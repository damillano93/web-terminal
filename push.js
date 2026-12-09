"use strict";
//
// Web Push: notifications that reach a phone with the app closed.
//
// The page can only notify while it runs, and iOS suspends a backgrounded
// Safari page within seconds. So the server watches the same signals the page
// does (OSC 9 / OSC 777 notifications, OSC 133 long commands) in the raw PTY
// output, and when nobody is looking at that terminal it sends a push to every
// device the account subscribed. The service worker (public/sw.js) shows it.
//
// State lives in one file next to the prefs: the VAPID key pair (generated on
// first use) and the subscriptions per account. Owner-only permissions.

const fs = require("fs");
const path = require("path");

let webpush = null;
try { webpush = require("web-push"); } catch (_) { /* push stays disabled */ }

const FILE = process.env.WEB_TERMINAL_PUSH_FILE || path.join(__dirname, ".push.json");
const MAX_SUBS_PER_USER = 10;
const LONG_COMMAND_MS = 15000;          // same threshold as the page
const MIN_GAP_MS = 4000;                // per terminal, so a chatty app cannot spam
const OSC_TAIL_MAX = 4096;

let state = { vapid: null, subject: "", subs: {} };

function load() {
  try {
    const obj = JSON.parse(fs.readFileSync(FILE, "utf8"));
    if (obj && typeof obj === "object") state = { vapid: obj.vapid || null, subject: obj.subject || "", subs: obj.subs || {} };
  } catch (_) {}
}

function save() {
  try { fs.writeFileSync(FILE, JSON.stringify(state, null, 1), { mode: 0o600 }); } catch (_) {}
  try { fs.chmodSync(FILE, 0o600); } catch (_) {}
}

load();

function enabled() { return !!webpush; }

// Generated once and kept: rotating the keys silently invalidates every
// subscription the devices hold.
function keys() {
  if (!webpush) return null;
  if (!state.vapid) {
    state.vapid = webpush.generateVAPIDKeys();
    save();
  }
  return state.vapid;
}

function publicKey() { const k = keys(); return k ? k.publicKey : null; }

// Apple rejects a push whose JWT "sub" is not a real mailto: or https: URL.
// Use this server's own origin (learnt from the subscribing request) so no
// address has to be configured.
function setSubjectFromOrigin(origin) {
  if (process.env.WEB_TERMINAL_PUSH_SUBJECT) return;
  if (!/^https:\/\/[^/]+$/.test(origin || "") || state.subject === origin) return;
  state.subject = origin;
  save();
}

function subject() {
  return process.env.WEB_TERMINAL_PUSH_SUBJECT || state.subject || "https://localhost";
}

function validSub(s) {
  return s && typeof s.endpoint === "string" && /^https:\/\//.test(s.endpoint) && s.endpoint.length < 2048 &&
    s.keys && typeof s.keys.p256dh === "string" && typeof s.keys.auth === "string";
}

function subscribe(user, sub, label) {
  if (!validSub(sub)) return false;
  const list = (state.subs[user] || []).filter((x) => x.endpoint !== sub.endpoint);
  list.push({ endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth },
    label: String(label || "").slice(0, 80), at: Date.now() });
  state.subs[user] = list.slice(-MAX_SUBS_PER_USER);
  save();
  return true;
}

function unsubscribe(user, endpoint) {
  const list = state.subs[user] || [];
  const next = list.filter((x) => x.endpoint !== endpoint);
  if (next.length === list.length) return false;
  state.subs[user] = next;
  save();
  return true;
}

function count(user) { return (state.subs[user] || []).length; }

async function send(user, payload) {
  if (!webpush) return { sent: 0 };
  const k = keys();
  const list = state.subs[user] || [];
  let sent = 0;
  const gone = [];
  await Promise.all(list.map(async (s) => {
    try {
      await webpush.sendNotification(s, JSON.stringify(payload), {
        TTL: 60 * 60,
        urgency: "high",
        topic: payload.topic,
        vapidDetails: { subject: subject(), publicKey: k.publicKey, privateKey: k.privateKey },
      });
      sent++;
    } catch (e) {
      // 404/410: the device dropped the subscription (app removed, permission
      // revoked). Forget it, or every later push pays for a dead endpoint.
      if (e && (e.statusCode === 404 || e.statusCode === 410)) gone.push(s.endpoint);
      else console.warn("push failed", e && e.statusCode, String(e && e.body || e).slice(0, 200));
    }
  }));
  if (gone.length) {
    state.subs[user] = (state.subs[user] || []).filter((s) => !gone.includes(s.endpoint));
    save();
  }
  return { sent, removed: gone.length };
}

// ---------------------------------------------------------------------------
// Output scanner, one per terminal. Mirrors installProgress() in the page.
// ---------------------------------------------------------------------------
const OSC_RE = /\x1b\](9|777|133);([^\x07\x1b]*)(?:\x07|\x1b\\)/g;

class Watcher {
  // notify(title, body) is called when the terminal has something to say.
  constructor(notify) {
    this.notify = notify;
    this.tail = "";
    this.cmd = null;
    this.cmdAt = 0;
  }

  scan(d) {
    if (d.indexOf("\x1b]") < 0 && !this.tail) return;
    let s = this.tail + d;
    this.tail = "";
    let m, end = 0;
    OSC_RE.lastIndex = 0;
    while ((m = OSC_RE.exec(s))) {
      end = OSC_RE.lastIndex;
      this.osc(m[1], m[2]);
    }
    // An OSC cut in half by the chunk boundary: keep it for the next chunk.
    const open = s.lastIndexOf("\x1b]");
    if (open >= end && s.length - open < OSC_TAIL_MAX) this.tail = s.slice(open);
  }

  osc(code, data) {
    if (code === "9") {
      if (/^4;/.test(data)) return;          // progress report, not a message
      const msg = data.trim();
      if (msg) this.notify(msg.slice(0, 200), "");
    } else if (code === "777") {
      const m = /^notify;([^;]*);?(.*)$/s.exec(data);
      if (m) this.notify(m[1].slice(0, 120), m[2].slice(0, 300));
    } else if (code === "133") {
      const kind = data[0];
      if (kind === "C") {
        const m = /cmd=([^;]*)/.exec(data);
        let cmd = null;
        try { cmd = m ? decodeURIComponent(m[1]) : null; } catch (_) {}
        this.cmd = cmd;
        this.cmdAt = Date.now();
      } else if (kind === "D") {
        const was = this.cmd, took = this.cmdAt ? Date.now() - this.cmdAt : 0;
        this.cmd = null;
        this.cmdAt = 0;
        if (was && took > LONG_COMMAND_MS) {
          const code = Number(data.split(";")[1]);
          const ok = !(Number.isFinite(code) && code);
          this.notify(`${was.slice(0, 80)} ${ok ? "finished" : "failed (" + code + ")"}`, `Took ${fmtDuration(took)}`);
        }
      }
    }
  }
}

function fmtDuration(ms) {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ${s % 60} s`;
  return `${Math.floor(m / 60)} h ${m % 60} min`;
}

module.exports = { enabled, publicKey, setSubjectFromOrigin, subscribe, unsubscribe, count, send, Watcher, MIN_GAP_MS };
