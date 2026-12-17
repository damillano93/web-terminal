// Bundled by scripts/build.js with esbuild → public/app.js
//
// Default renderer is xterm.js (battle-tested, splits-safe, works in Safari).
// Append ?renderer=ghostty to the URL to try ghostty-web instead.

import "@xterm/xterm/css/xterm.css";
// Curated slice of the Gogh catalog, vendored by scripts/fetch-themes.js.
// Refresh or extend the list with `npm run themes`.
import GOGH_THEMES from "./gogh-themes.json";

// ---------------------------------------------------------------------------
// UI icons — one stroke style everywhere instead of Unicode/emoji glyphs, which
// render differently on every OS (and as colour emoji on iOS). Paths follow
// Lucide (https://lucide.dev, ISC licence), 24×24, stroked with currentColor,
// redrawn square-cornered and drawn thin (openmono.com style): a hairline,
// square caps and mitred joins, so the icons match the 1px square chrome.
// ---------------------------------------------------------------------------
const ICON_PATHS = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronsDown: '<path d="m7 6 5 5 5-5M7 13l5 5 5-5"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  arrowDown: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  enter: '<path d="M20 4v11H4M9 10l-5 5 5 5"/>',
  keyboardHide: '<rect x="2" y="2" width="20" height="13" rx="2"/><path d="M6 6h.01M10 6h.01M14 6h.01M18 6h.01M7 11h10M9 19l3 3 3-3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4"/><path d="M16 4h4v18H4V4h4"/>',
  command: '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
  bell: '<path d="M10.27 21a2 2 0 0 0 3.46 0M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>',
  play: '<path d="M6 3l14 9-14 9z"/>',
  rows: '<rect x="3" y="5" width="18" height="6" rx="1.5"/><rect x="3" y="13" width="18" height="6" rx="1.5"/>',
  keyboard: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>',
  copy: '<rect x="8" y="8" width="14" height="14"/><path d="M4 16H2V2h14v2"/>',
  paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  maximize: '<path d="M8 3H3v5M21 8V3h-5M3 16v5h5M16 21h5v-5"/>',
  minimize: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
  window: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8h20M6 4v4M10 4v4"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/>',
  palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  page: '<path d="M14 2H4v20h16V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  pencil: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5zM15 5l4 4"/>',
  splitRight: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/>',
  splitDown: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18"/>',
  download: '<path d="M21 15v6H3v-6M7 10l5 5 5-5M12 15V3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  logout: '<path d="M9 21H3V3h6M16 17l5-5-5-5M21 12H9"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
  devices: '<rect x="2" y="4" width="14" height="11" rx="1"/><path d="M6 19h6M9 15v4"/><rect x="17" y="9" width="5" height="11" rx="1"/>',
  file: '<path d="M14 2H4v20h16V8z"/><path d="M14 2v6h6"/>',
};
// Square corners for every <rect>, whatever the path table above says.
for (const k in ICON_PATHS) ICON_PATHS[k] = ICON_PATHS[k].replace(/ rx="[^"]*"/g, "");
function icon(name, size) {
  const px = size || 16;
  // 1.5 units of a 24-unit box: about 1px at 16px, the weight of the chrome's borders.
  return '<svg class="ic" width="' + px + '" height="' + px + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">' + (ICON_PATHS[name] || "") + "</svg>";
}

let RENDERER = "xterm.js";
let TerminalCtor = null;
let FitAddonCtor = null;
// Optional xterm.js addons; all null under ghostty-web, which has its own.
let XtermAddons = null;
let CURRENT_USER = null;

async function fetchCurrentUser() {
  try {
    const r = await fetch("/api/me", { credentials: "include" });
    if (r.status === 200) {
      const j = await r.json();
      if (j && typeof j.email === "string") CURRENT_USER = j.email;
    } else if (r.status === 401 || r.status === 302 || r.status === 0) {
      location.href = "/login";
    }
  } catch (_) {}
}

async function loadXterm() {
  const xt = await import("@xterm/xterm");
  const fit = await import("@xterm/addon-fit");
  TerminalCtor = xt.Terminal;
  FitAddonCtor = fit.FitAddon;
  RENDERER = "xterm.js";
  const [search, links, unicode, clip, webgl, image, serialize] = await Promise.all([
    import("@xterm/addon-search"),
    import("@xterm/addon-web-links"),
    import("@xterm/addon-unicode11"),
    import("@xterm/addon-clipboard"),
    import("@xterm/addon-webgl"),
    import("@xterm/addon-image"),
    import("@xterm/addon-serialize"),
  ]);
  XtermAddons = {
    Search: search.SearchAddon,
    WebLinks: links.WebLinksAddon,
    Unicode11: unicode.Unicode11Addon,
    Clipboard: clip.ClipboardAddon,
    Webgl: webgl.WebglAddon,
    Image: image.ImageAddon,
    Serialize: serialize.SerializeAddon,
  };
}

async function setupRenderer() {
  const params = new URLSearchParams(location.search);
  const wantGhostty = params.get("renderer") === "ghostty";
  if (wantGhostty) {
    try {
      const gh = await import("ghostty-web");
      if (typeof gh.init === "function") await gh.init();
      if (!gh.Terminal) throw new Error("ghostty-web: Terminal export missing");
      TerminalCtor = gh.Terminal;
      FitAddonCtor = null;
      RENDERER = "ghostty-web";
    } catch (err) {
      console.warn("[web-terminal] ghostty-web load failed, falling back:", err);
      await loadXterm();
    }
  } else {
    await loadXterm();
  }
}

// ---------------------------------------------------------------------------
// Theme + background settings
// ---------------------------------------------------------------------------
const PANE_BG_RGB = [10, 13, 18];
const TERM_THEME_BASE = {
  foreground: "#e6edf3",
  cursor: "#e6edf3",
  cursorAccent: "#0a0d12",
  selectionBackground: "rgba(47,129,247,0.35)",
  black: "#484f58", red: "#ff7b72", green: "#3fb950", yellow: "#d29922",
  blue: "#58a6ff", magenta: "#bc8cff", cyan: "#39c5cf", white: "#b1bac4",
  brightBlack: "#6e7681", brightRed: "#ffa198", brightGreen: "#56d364",
  brightYellow: "#e3b341", brightBlue: "#79c0ff", brightMagenta: "#d2a8ff",
  brightCyan: "#56d4dd", brightWhite: "#f0f6fc",
};

// E-ink palette: black on white, and every ANSI colour chosen so it stays
// distinguishable once the panel renders it in greyscale. That means picking by
// LUMINOSITY rather than hue — two colours that look different on an LCD can be
// the identical shade of grey on e-paper. Nothing is lighter than #6a6a6a, or
// it disappears against white.
// Every entry was generated from a hue plus a target GREYSCALE level, then
// checked for WCAG contrast against white (all ≥4.8:1). Picking by hue alone is
// the trap: red #ff0000 and green #00a000 look obviously different on an LCD
// and land on nearly the same grey on e-paper, which makes `git status` or a
// test run unreadable. Here red and green sit 32 grey levels apart.
const TERM_THEME_EINK = {
  foreground: "#000000",
  cursor: "#000000",
  cursorAccent: "#ffffff",
  selectionBackground: "#000000",
  selectionForeground: "#ffffff",
  black: "#000000",   red: "#6e1512",     green: "#227213",   yellow: "#725a13",
  blue: "#0c1c4b",    magenta: "#4f0d4f", cyan: "#105a65",    white: "#3d3d3d",
  brightBlack: "#636363", brightRed: "#9a1d19", brightGreen: "#288415",
  brightYellow: "#886c16", brightBlue: "#142e7b", brightMagenta: "#721372",
  brightCyan: "#15717f", brightWhite: "#000000",
};

// ---------------------------------------------------------------------------
// Theme registry
// ---------------------------------------------------------------------------
// The two built-ins and every Gogh palette are normalised to one shape, so the
// picker, the UI chrome and the xterm mapping all read the same fields.
//
// A Gogh theme is COLOURS ONLY — 16 ANSI slots plus background/foreground/
// cursor. It says nothing about typography, which is why the font lives in its
// own preference further down rather than travelling with the theme.
const XTERM_ANSI_KEYS = [
  "black", "red", "green", "yellow", "blue", "magenta", "cyan", "white",
  "brightBlack", "brightRed", "brightGreen", "brightYellow",
  "brightBlue", "brightMagenta", "brightCyan", "brightWhite",
];

function normaliseBuiltin(id, name, variant, bg, t, special) {
  return {
    id, name, variant, special: special || null, builtin: true, author: "web-terminal",
    bg, fg: t.foreground, cursor: t.cursor,
    ansi: XTERM_ANSI_KEYS.map((k) => t[k]),
    extra: {
      cursorAccent: t.cursorAccent,
      selectionBackground: t.selectionBackground,
      selectionForeground: t.selectionForeground,
    },
  };
}

const THEMES = [
  normaliseBuiltin("wt-dark", "Web Terminal Dark", "dark", rgbToHex(PANE_BG_RGB), TERM_THEME_BASE),
  normaliseBuiltin("eink", "E-ink · e-paper", "light", "#ffffff", TERM_THEME_EINK, "eink"),
  ...GOGH_THEMES.map((t) => ({ ...t, special: null, builtin: false, extra: {} })),
];
const THEME_BY_ID = new Map(THEMES.map((t) => [t.id, t]));

// The full Gogh catalog (~1250) is a separate ~400 KB file, fetched only when
// the picker opens or when the saved theme is not in the curated slice above.
// Curated themes keep their place at the top; a catalog entry with the same
// name as one already listed is skipped (upstream renames would otherwise
// show Tokyo Night twice).
let _allThemesPromise = null;
function loadAllThemes() {
  if (!_allThemesPromise) {
    _allThemesPromise = fetch("/gogh-themes-all.json", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        const names = new Set(THEMES.map((t) => t.name.toLowerCase()));
        for (const t of Array.isArray(list) ? list : []) {
          if (!t || THEME_BY_ID.has(t.id) || names.has(String(t.name).toLowerCase())) continue;
          const th = { ...t, special: null, builtin: false, extra: {} };
          THEMES.push(th);
          THEME_BY_ID.set(th.id, th);
        }
        return THEMES.length;
      })
      .catch(() => { _allThemesPromise = null; return THEMES.length; });
  }
  return _allThemesPromise;
}
// A theme id the user saved that the curated slice cannot resolve; boot loads
// the full catalog before painting when this is set.
let pendingThemeId = null;

// ---------------------------------------------------------------------------
// Fonts — a separate axis from the theme, on purpose (see above).
// ---------------------------------------------------------------------------
// Each stack names one font and then falls straight through to the generic
// monospace family. Chaining several real fonts as fallbacks would mean picking
// "Menlo" silently renders as something else on a machine that has both.
const FONT_STACKS = [
  { id: "jetbrains-mono", name: "JetBrains Mono", stack: '"JetBrains Mono", ui-monospace, monospace', served: true },
  { id: "sf-mono", name: "SF Mono", stack: '"SF Mono", "SFMono-Regular", ui-monospace, monospace' },
  { id: "menlo", name: "Menlo", stack: 'Menlo, ui-monospace, monospace' },
  { id: "monaco", name: "Monaco", stack: 'Monaco, ui-monospace, monospace' },
  { id: "fira-code", name: "Fira Code", stack: '"Fira Code", ui-monospace, monospace', served: true },
  { id: "cascadia-code", name: "Cascadia Code", stack: '"Cascadia Code", "Cascadia Mono", ui-monospace, monospace' },
  { id: "ibm-plex-mono", name: "IBM Plex Mono", stack: '"IBM Plex Mono", ui-monospace, monospace', served: true },
  { id: "source-code-pro", name: "Source Code Pro", stack: '"Source Code Pro", ui-monospace, monospace' },
  { id: "hack", name: "Hack", stack: 'Hack, ui-monospace, monospace' },
  { id: "inconsolata", name: "Inconsolata", stack: 'Inconsolata, ui-monospace, monospace' },
  { id: "roboto-mono", name: "Roboto Mono", stack: '"Roboto Mono", ui-monospace, monospace' },
  { id: "ubuntu-mono", name: "Ubuntu Mono", stack: '"Ubuntu Mono", ui-monospace, monospace' },
  { id: "iosevka", name: "Iosevka", stack: 'Iosevka, ui-monospace, monospace', served: true },
  { id: "berkeley-mono", name: "Berkeley Mono", stack: '"Berkeley Mono", ui-monospace, monospace' },
  { id: "courier-new", name: "Courier New", stack: '"Courier New", monospace' },
  { id: "system-mono", name: "System default", stack: 'ui-monospace, monospace' },
];
const FONT_BY_ID = new Map(FONT_STACKS.map((f) => [f.id, f]));
const FONT_SIZE_MIN = 8;
const FONT_SIZE_MAX = 32;

// ---------------------------------------------------------------------------
// Preferences — the look is per DEVICE, snippets are per account
// ---------------------------------------------------------------------------
// Theme, font and font size belong to the screen in front of you: a small font
// on the phone must not shrink the Mac's. They live in this browser's
// localStorage, which wins. The server still keeps the account's last choice
// (window.__WT_PREFS__, inlined into the HTML), but only as the starting look
// for a device that has never chosen one. Snippets stay shared by the account.
const PREFS_KEY = "wt.prefs.v1";
const LEGACY_THEME_KEY = "wt.theme";
const DEFAULT_PREFS = { themeId: "wt-dark", fontFamily: "jetbrains-mono", fontSize: 13 };
const prefs = { ...DEFAULT_PREFS };
// Per device: never taken from the account once this browser has its own.
const DEVICE_PREF_KEYS = ["themeId", "fontFamily", "fontSize"];

// Returns only the fields that are actually valid here — an unknown theme id
// (a Gogh theme dropped from the curated list, say) falls back to the default
// instead of rendering an undefined palette.
function validPrefs(raw) {
  const out = {};
  if (raw && typeof raw === "object") {
    if (THEME_BY_ID.has(raw.themeId)) out.themeId = raw.themeId;
    if (FONT_BY_ID.has(raw.fontFamily)) out.fontFamily = raw.fontFamily;
    const n = Math.round(Number(raw.fontSize));
    if (Number.isFinite(n) && n >= FONT_SIZE_MIN && n <= FONT_SIZE_MAX) out.fontSize = n;
    if (Array.isArray(raw.snippets)) {
      out.snippets = raw.snippets.filter((x) => typeof x === "string" && x.trim() && x.length <= 300).slice(0, 40);
    }
  }
  return out;
}

function loadPrefs() {
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(PREFS_KEY) || "null"); } catch (_) {}
  if (!cached) {
    // Migrate the pre-Gogh single-key setting, so an existing e-ink choice
    // survives the upgrade instead of silently reverting to dark.
    try {
      const legacy = localStorage.getItem(LEGACY_THEME_KEY);
      if (legacy === "eink") cached = { themeId: "eink" };
      else if (legacy === "dark") cached = { themeId: "wt-dark" };
    } catch (_) {}
  }
  // Account first (snippets, and the look for a device with no choice yet),
  // then this device's own look on top.
  Object.assign(prefs, validPrefs(window.__WT_PREFS__));
  const local = validPrefs(cached);
  for (const k of DEVICE_PREF_KEYS) if (k in local) prefs[k] = local[k];
  const wanted = (cached && cached.themeId) || (window.__WT_PREFS__ && window.__WT_PREFS__.themeId);
  pendingThemeId = typeof wanted === "string" && !THEME_BY_ID.has(wanted) ? wanted : null;
}

let _prefsPostTimer = null;
function savePrefs(patch) {
  Object.assign(prefs, validPrefs({ ...prefs, ...patch }));
  // bg/fg/variant are denormalised paint hints for the pre-paint script in
  // app.html, which cannot resolve a theme id without loading the whole bundle.
  // They are cached data, never the source of truth — validPrefs ignores them
  // on the way back in.
  const th = currentTheme();
  const payload = { ...prefs, bg: th.bg, fg: th.fg, variant: th.variant };
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(payload)); } catch (_) {}
  // Debounced: dragging the font-size slider would otherwise be one POST per pixel.
  if (_prefsPostTimer) clearTimeout(_prefsPostTimer);
  _prefsPostTimer = setTimeout(() => {
    _prefsPostTimer = null;
    fetch("/api/prefs", {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {});
  }, 400);
}

function currentTheme() {
  return THEME_BY_ID.get(prefs.themeId) || THEME_BY_ID.get("wt-dark");
}

function isEink() {
  return currentTheme().special === "eink";
}

function currentFont() {
  return FONT_BY_ID.get(prefs.fontFamily) || FONT_STACKS[0];
}

// iPadOS ships none of JetBrains Mono, Fira Code, Cascadia or Hack, so most of
// this list silently renders as the ui-monospace fallback there. Saying so in
// the picker is the difference between "this font does nothing" and "that font
// isn't installed on this device".
const _fontAvail = new Map();
function fontIsAvailable(f) {
  if (f.id === "system-mono") return true;   // by definition
  if (f.served) return true;                 // shipped in /fonts (scripts/build.js)
  if (_fontAvail.has(f.id)) return _fontAvail.get(f.id);
  const first = /^"?([^",]+)"?/.exec(f.stack);
  const ok = first ? measureFontPresent(first[1].trim()) : true;
  _fontAvail.set(f.id, ok);
  return ok;
}

// document.fonts.check() is NOT usable for this: it answers "could this be
// rendered", and the fallback always can, so it returns true even for a font
// name that is pure nonsense. Measure instead — set a probe in `name, generic`
// and compare it against the generic alone. Identical widths across three
// different generics means the browser fell back every time, i.e. the font is
// not installed. Long, mixed-width text makes the difference obvious.
function measureFontPresent(name) {
  const probe = document.createElement("span");
  probe.textContent = "mmmmmmmmmmlliWWWW@1234";
  probe.style.cssText =
    "position:absolute;left:-9999px;top:-9999px;white-space:pre;font-size:72px;";
  document.body.appendChild(probe);
  let present = false;
  for (const base of ["monospace", "serif", "sans-serif"]) {
    probe.style.fontFamily = base;
    const baseline = probe.getBoundingClientRect().width;
    probe.style.fontFamily = `"${name}", ${base}`;
    if (Math.abs(probe.getBoundingClientRect().width - baseline) > 0.5) { present = true; break; }
  }
  probe.remove();
  return present;
}

// --- small colour helpers, used to derive the UI chrome from a palette ------
function rgbToHex(rgb) {
  return "#" + rgb.map((n) => Math.max(0, Math.min(255, n | 0)).toString(16).padStart(2, "0")).join("");
}
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!m) return [0, 0, 0];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mixRgb(a, b, t) {
  return [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
}
function rgbCss(rgb) { return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`; }

// On a light palette the bright ANSI slots are washed out against the paper —
// bright yellow on white is close to invisible. Pick the dim slot there and the
// bright one on dark, which is the pairing each family was designed around.
function accentOf(th) {
  return th.variant === "light" ? (th.ansi[4] || th.ansi[12]) : (th.ansi[12] || th.ansi[4]);
}

const CHROME_VARS = [
  "--bg", "--bg-elev", "--bg-elev-2", "--pane-bg-rgb", "--fg", "--muted",
  "--border", "--border-strong", "--accent", "--accent-hover", "--error",
  "--success", "--warning", "--pane-active",
];

// The built-ins keep the hand-written values in style.css — the e-ink palette in
// particular was tuned by greyscale luminosity and must not be re-derived by a
// generic formula. Only Gogh themes get computed chrome.
function applyChromeVars(th) {
  const r = document.documentElement;
  if (th.builtin) {
    for (const v of CHROME_VARS) r.style.removeProperty(v);
    return;
  }
  const bg = hexToRgb(th.bg);
  const fg = hexToRgb(th.fg);
  const light = th.variant === "light";
  const accent = accentOf(th);
  const set = (k, v) => r.style.setProperty(k, v);
  set("--bg", th.bg);
  set("--bg-elev", rgbCss(mixRgb(bg, fg, 0.07)));
  set("--bg-elev-2", rgbCss(mixRgb(bg, fg, 0.12)));
  set("--pane-bg-rgb", bg.join(", "));
  set("--fg", th.fg);
  set("--muted", rgbCss(mixRgb(bg, fg, 0.58)));
  set("--border", rgbCss(mixRgb(bg, fg, 0.20)));
  set("--border-strong", rgbCss(mixRgb(bg, fg, 0.34)));
  set("--accent", accent);
  set("--accent-hover", light ? (th.ansi[12] || accent) : (th.ansi[4] || accent));
  set("--error", light ? th.ansi[1] : (th.ansi[9] || th.ansi[1]));
  set("--success", light ? th.ansi[2] : (th.ansi[10] || th.ansi[2]));
  set("--warning", light ? th.ansi[3] : (th.ansi[11] || th.ansi[3]));
  set("--pane-active", accent);
}

function applyUiTheme() {
  const th = currentTheme();
  document.documentElement.setAttribute("data-theme", th.special === "eink" ? "eink" : th.variant);
  applyChromeVars(th);
  applyThemeColor();
  // Repaint any terminal that already exists. Runs before `tabs` is built on
  // the very first call, hence the guard.
  if (typeof tabs === "undefined" || !tabs) return;
  const t = termTheme();
  for (const tab of tabs) {
    forEachPane(tab.layoutRoot, (p) => {
      if (p.term && p.term.options) {
        try { p.term.options.theme = t; } catch (_) {}
      }
    });
  }
}

// Remembered so the e-ink toggle can put back the palette you were using rather
// than dumping you on the default. Deliberately not persisted: it is a
// this-session convenience, not a preference.
let preEinkThemeId = null;

function setUiTheme(id) {
  if (!THEME_BY_ID.has(id)) return;
  if (id === "eink" && prefs.themeId !== "eink") preEinkThemeId = prefs.themeId;
  savePrefs({ themeId: id });
  applyUiTheme();
}

// Applies the font to every live pane. xterm needs a refit afterwards: the
// character cell changed size, so the cols/rows it reported to the PTY are now
// wrong and full-screen apps would draw to the old geometry.
function applyFontSettings() {
  const f = currentFont();
  const r = document.documentElement;
  r.style.setProperty("--term-font", f.stack);
  r.style.setProperty("--term-font-size", prefs.fontSize + "px");
  if (typeof tabs === "undefined" || !tabs) return;
  const each = (fn) => { for (const tab of tabs) forEachPane(tab.layoutRoot, fn); };
  each((p) => p.refreshFont());
  fontReady(f).then(() => { if (currentFont() === f) each((p) => p.refreshFont()); });
}

// Served fonts download on first use, and xterm measures its cell size from
// whatever is loaded at that moment: render with the fallback, then the real
// face arrives and every glyph sits on the wrong grid. So load regular + bold
// explicitly, then make each pane re-measure.
const _fontLoads = new Map();
function fontReady(f) {
  if (!f.served || !document.fonts || !document.fonts.load) return Promise.resolve();
  if (!_fontLoads.has(f.id)) {
    const fam = /^"?([^",]+)"?/.exec(f.stack)[1];
    _fontLoads.set(f.id, Promise.all([
      document.fonts.load(`400 16px "${fam}"`),
      document.fonts.load(`700 16px "${fam}"`),
    ]).catch(() => {}));
  }
  return _fontLoads.get(f.id);
}

function setFont(patch) {
  savePrefs(patch);
  applyFontSettings();
}

// Drops mouse reports whose coordinates came out as NaN.
//
// xterm derives mouse-report coordinates from event.clientX/clientY. A touch
// event carries neither, so on a phone the numbers come out NaN — and xterm's
// own clamp cannot rescue them, because Math.min(Math.max(NaN, 1), cols) is
// still NaN. It then encodes ESC[<b;NaN;NaNM and sends that to the PTY, where
// any application with mouse tracking on (Claude Code, vim, htop, less) hands
// it to the shell, which echoes it. That is the "aN;NaNMaN;NaNM…" garbage
// spraying across the screen.
//
// Dropping is the whole fix, not a workaround: iOS also synthesises a normal
// mouse event for the same tap, and THAT one has real coordinates and produces
// a correct report. Only the broken duplicate goes in the bin.
//
// Matched narrowly on the SGR mouse prefix so that typing or pasting the literal
// text "NaN" — perfectly ordinary input — is never touched.
function isBrokenMouseReport(d) {
  return d.indexOf("NaN") !== -1 && d.indexOf("\x1b[<") !== -1;
}

// ---------------------------------------------------------------------------
// Phone key bar (Termux-style extra keys)
// ---------------------------------------------------------------------------
// A phone's on-screen keyboard has no Esc, no Tab, no Ctrl and no arrows, so a
// terminal on one is stuck: no vim, no Ctrl-C, no shell history. This is the
// same two-row layout Termux ships by default.
//
// Only rendered on phone-sized viewports — see the media queries in style.css.
// An iPad has room for a real keyboard and does not need the screen taken away.
// Termux's default seven, plus two: enter (asked for) and the pipe, which the
// iOS keyboard buries two layers deep and a shell needs constantly. Both rows
// are eight wide on purpose — with flex:1 keys, a 7 and an 8 row would render at
// visibly different widths.
// A finger-driven screen. hover:none alone misses an iPhone with
// AssistiveTouch, a paired mouse or "Request Desktop Website" (Safari then
// reports hover), so a coarse pointer on a phone-sized screen counts too.
// Keep in step with the media queries in style.css.
const TOUCH_MQ = "(hover: none), (any-pointer: coarse) and (max-width: 600px), (any-pointer: coarse) and (max-height: 500px)";

const KEYBAR_ROWS = [
  // The four arrows form an inverted-T: ↑ sits directly above ↓, with ← and →
  // flanking it, so the cluster reads as a real d-pad instead of scattered
  // glyphs. Everything else fills the remaining columns; both rows are eight
  // wide so flex:1 keys line up.
  [
    { label: "esc", key: "esc" },
    { label: "/", text: "/" },
    { label: "-", text: "-" },
    { label: "|", text: "|" },
    { label: "↑", key: "up" },        // column 5 — directly over ↓ below
    { label: "home", key: "home" },
    { label: "end", key: "end" },
    { label: "pgup", key: "pgup" },
  ],
  [
    { label: "tab", key: "tab" },
    { label: "ctrl", mod: "ctrl" },
    { label: "alt", mod: "alt" },
    { label: "←", key: "left" },
    { label: "↓", key: "down" },      // column 5 — under ↑
    { label: "→", key: "right" },
    { label: "pgdn", key: "pgdn" },
    // Bottom right, where it sits on a real keyboard. `big` because the glyph
    // is intrinsically small in a mono face and this is the most-pressed key.
    { label: "⏎", key: "enter", big: true },
  ],
];

// null = off, "armed" = applies to the next key then clears, "locked" = stays on
// until tapped again. Termux's double-tap-to-lock, which is what makes Ctrl-C
// followed by Ctrl-C bearable.
const stickyMods = { ctrl: null, alt: null };

// Cursor and edit keys change shape depending on DECCKM: an app that turned on
// application cursor keys (vim, less) expects ESC O A where the shell expects
// ESC [ A. Sending the wrong one prints stray letters instead of moving.
function seqFor(name, term) {
  const app = !!(term && term.modes && term.modes.applicationCursorKeysMode);
  const csi = app ? "\x1bO" : "\x1b[";
  switch (name) {
    case "esc": return "\x1b";
    case "tab": return "\t";
    // CR, not LF: a PTY in canonical mode ends a line on carriage return.
    case "enter": return "\r";
    case "up": return csi + "A";
    case "down": return csi + "B";
    case "right": return csi + "C";
    case "left": return csi + "D";
    case "home": return csi + "H";
    case "end": return csi + "F";
    case "pgup": return "\x1b[5~";
    case "pgdn": return "\x1b[6~";
    default: return "";
  }
}

// Ctrl+<letter> is the letter with the top three bits cleared: Ctrl-C is 0x03.
// Alt+<key> is the key prefixed with ESC, which is how terminals have always
// encoded Meta.
function applyMods(base) {
  let out = base;
  if (stickyMods.ctrl && out.length === 1) {
    const c = out.toUpperCase().charCodeAt(0);
    if (c >= 63 && c <= 95) out = String.fromCharCode(c & 0x1f);
    else if (c >= 97 && c <= 122) out = String.fromCharCode(c & 0x1f);
  }
  if (stickyMods.alt) out = "\x1b" + out;
  return out;
}

function clearArmedMods() {
  let changed = false;
  for (const m of ["ctrl", "alt"]) {
    if (stickyMods[m] === "armed") { stickyMods[m] = null; changed = true; }
  }
  if (changed) renderKeyBarState();
}

// Called from the panes' custom key handler. Returns the bytes to send when a
// sticky modifier is pending, or null to let xterm handle the key normally.
function consumeStickyMods(e) {
  if (!stickyMods.ctrl && !stickyMods.alt) return null;
  // Modifier keys themselves must not consume the arming.
  if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "Meta") return null;
  let base;
  if (e.key === "Enter") base = "\r";
  else if (e.key === "Tab") base = "\t";
  else if (e.key === "Backspace") base = "\x7f";
  else if (e.key && e.key.length === 1) base = e.key;
  else return null;   // arrows and F-keys: leave them to xterm
  const out = applyMods(base);
  clearArmedMods();
  e.preventDefault();
  return out;
}

function renderKeyBarState() {
  const bar = document.getElementById("keybar");
  if (!bar) return;
  bar.querySelectorAll("button[data-mod]").forEach((b) => {
    const state = stickyMods[b.getAttribute("data-mod")];
    b.classList.toggle("armed", state === "armed");
    b.classList.toggle("locked", state === "locked");
  });
}

function pressKeyBarButton(spec) {
  const pane = activePane;
  if (!pane) return;

  if (spec.mod) {
    // off → armed → locked → off. Two taps to lock is Termux's behaviour and
    // it is what makes repeated Ctrl-C tolerable.
    const cur = stickyMods[spec.mod];
    stickyMods[spec.mod] = cur === null ? "armed" : cur === "armed" ? "locked" : null;
    renderKeyBarState();
    return;
  }

  const base = spec.text != null ? spec.text : seqFor(spec.key, pane.term);
  // A modifier only combines with a literal character. Ctrl+↑ has its own CSI
  // encoding that nothing here needs, so arrows ignore the sticky state.
  const send = spec.text != null ? applyMods(base) : base;
  pane.sendInput(send);
  clearArmedMods();
}

// Collapsed state is per device, like zen: the bar is worth its space on a
// phone you are actually typing on, and in the way when you are only reading.
const KEYBAR_KEY = "wt.keybar.collapsed.v1";
let keybarCollapsed = false;
try { keybarCollapsed = localStorage.getItem(KEYBAR_KEY) === "1"; } catch (_) {}

// A physical keyboard on a touch device (an iPad with a Bluetooth keyboard and
// no trackpad still reports hover:none, so CSS keeps the bar): the bar's keys
// are all on the real keyboard, so it hides by itself. There is no API for
// "a keyboard is attached"; the tell is a key press that carries a physical
// key code (the on-screen keyboard sends none) while the on-screen keyboard is
// down. The on-screen keyboard coming up again means the real one is gone.
// Remembered per device so a reload does not flash the bar back in.
const KEYBAR_HW_KEY = "wt.keybar.hw.v1";
let hwKeyboard = false;
// "Show keys" tapped while a physical keyboard is in use: leave them alone
// until the on-screen keyboard has come and gone.
let hwOverride = false;
// Only on a tablet: on a phone the guess misfires (keys from the on-screen
// keyboard can carry a code while it is still animating in) and the bar then
// stays hidden for good. A phone with a real keyboard can hide it by hand.
const HW_KEYBOARD_GUESS = Math.min(screen.width, screen.height) >= 600;
try {
  hwKeyboard = HW_KEYBOARD_GUESS && localStorage.getItem(KEYBAR_HW_KEY) === "1";
  if (!HW_KEYBOARD_GUESS) localStorage.removeItem(KEYBAR_HW_KEY);
} catch (_) {}

// Shown on request anywhere (desktop, the Mac/Linux apps, a phone the media
// queries miss): the tab bar's keys button is on every device.
const KEYBAR_FORCE_KEY = "wt.keybar.force.v1";
let keybarForced = false;
try { keybarForced = localStorage.getItem(KEYBAR_FORCE_KEY) === "1"; } catch (_) {}
function setKeybarForced(on) {
  keybarForced = !!on;
  try { localStorage.setItem(KEYBAR_FORCE_KEY, keybarForced ? "1" : "0"); } catch (_) {}
}

function keybarHidden() {
  return keybarCollapsed || hwKeyboard || (!keybarForced && !window.matchMedia(TOUCH_MQ).matches);
}

function applyKeybarCollapsed() {
  const bar = document.getElementById("keybar");
  if (!bar) return;
  const hidden = keybarHidden();
  bar.classList.toggle("collapsed", hidden);
  document.documentElement.classList.toggle("keybar-force", !hidden);
  const h = document.getElementById("keybar-toggle");
  if (h) {
    h.classList.toggle("on", !hidden);
    h.setAttribute("aria-label", hidden ? "Show keys" : "Hide keys");
    h.title = hidden ? "Show keys (esc, ctrl, arrows…)" : "Hide keys";
  }
  // The terminal just gained or lost ~76px.
  requestAnimationFrame(() =>
    forEachPane(getLayoutRoot(), (p) => { try { p.fitNow(); } catch (_) {} }));
}

function setKeybarCollapsed(on) {
  keybarCollapsed = !!on;
  try { localStorage.setItem(KEYBAR_KEY, keybarCollapsed ? "1" : "0"); } catch (_) {}
  applyKeybarCollapsed();
}

function setHwKeyboard(on) {
  on = !!on;
  if (on && hwOverride) return;
  if (!on) hwOverride = false;
  if (on === hwKeyboard) return;
  hwKeyboard = on;
  try { localStorage.setItem(KEYBAR_HW_KEY, on ? "1" : "0"); } catch (_) {}
  if (!on) setTerminalInputMode(false);
  applyKeybarCollapsed();
}

// The tab bar's toggle and the palette: show the keys if anything hides them.
function toggleKeybar() {
  if (keybarHidden()) {
    hwOverride = hwKeyboard;
    hwKeyboard = false;
    try { localStorage.setItem(KEYBAR_HW_KEY, "0"); } catch (_) {}
    setKeybarForced(true);
    setKeybarCollapsed(false);
  } else {
    setKeybarForced(false);
    setKeybarCollapsed(true);
  }
}

// With a physical keyboard iPadOS floats a pill over the bottom of the page
// (language, ‹ ›, dictation). A page cannot remove it, but a field that says
// it wants no on-screen keyboard (inputmode="none") gets no keyboard UI at
// all, the pill included. Only ever set after a real physical key press, and
// lifted the moment a finger touches the page: without a physical keyboard
// that touch must be able to raise the on-screen one. If the keyboard is
// still there, the next key press puts it back.
function setTerminalInputMode(none) {
  for (const ta of document.querySelectorAll(".xterm-helper-textarea")) {
    const has = ta.getAttribute("inputmode") === "none";
    if (none === has) continue;
    if (none) ta.setAttribute("inputmode", "none"); else ta.removeAttribute("inputmode");
    // iOS reads inputmode when a field takes focus.
    if (document.activeElement === ta) { try { ta.blur(); ta.focus({ preventScroll: true }); } catch (_) {} }
  }
}

function installHwKeyboardWatch() {
  if (!window.matchMedia(TOUCH_MQ).matches || !HW_KEYBOARD_GUESS) return;
  window.addEventListener("keydown", (e) => {
    if (!e.isTrusted || !e.code || e.code === "Unidentified") return;
    if (document.documentElement.classList.contains("kb-open")) return;
    setHwKeyboard(true);
    const t = e.target;
    if (hwKeyboard && t && t.classList && t.classList.contains("xterm-helper-textarea") &&
        t.getAttribute("inputmode") !== "none") setTerminalInputMode(true);
  }, true);
  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") setTerminalInputMode(false);
  }, true);
}

function installKeyBar() {
  const bar = document.getElementById("keybar");
  if (!bar) return;

  // The bar's controls (show/hide keys, palette, image, hide keyboard) sit as
  // icons in the tab bar, so with the keys hidden the bar takes no room at all.
  const tool = (iconName, label, size) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tabbar-tool";
    b.innerHTML = icon(iconName, size || 17);
    b.title = label;
    b.setAttribute("aria-label", label);
    return b;
  };
  const toggle = tool("rows", "Show keys");
  toggle.id = "keybar-toggle";
  const paletteBtn = tool("command", "Commands, tabs and actions");
  paletteBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); openPalette(); });
  // Attach: a phone has no drag & drop and iOS will not paste an image into a
  // web page reliably, so pick from Photos/Files instead.
  const attachBtn = tool("paperclip", "Upload an image and type its path");
  const hideKb = tool("keyboardHide", "Hide the keyboard");
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = "image/*";
  picker.multiple = true;
  picker.hidden = true;
  const tools = document.createElement("div");
  tools.className = "tabbar-tools";
  tools.append(toggle, paletteBtn, attachBtn, hideKb, picker);
  const tabsBar = document.getElementById("tabs-bar");
  const addBtn = document.getElementById("tab-add");
  if (tabsBar && addBtn) tabsBar.insertBefore(tools, addBtn);

  // click, not pointerdown: iOS only opens a file picker from a real click.
  attachBtn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    picker.value = "";
    picker.click();
  });
  picker.addEventListener("change", () => {
    if (activePane && picker.files && picker.files.length) activePane.uploadImages(picker.files);
  });


  toggle.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    toggleKeybar();
  });
  // Blurring the hidden textarea is what actually lowers the iOS keyboard —
  // and with it the AutoFill strip, which is the only way to get that space
  // back short of turning AutoFill off in iOS Settings.
  hideKb.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    const ta = document.querySelector(".xterm-helper-textarea");
    if (ta) { try { ta.blur(); } catch (_) {} }
  });

  const keys = document.createElement("div");
  keys.className = "keybar-keys";
  bar.appendChild(keys);

  for (const row of KEYBAR_ROWS) {
    const el = document.createElement("div");
    el.className = "keybar-row";
    for (const spec of row) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "keybar-key" + (spec.mod ? " keybar-mod" : "") + (spec.big ? " keybar-big" : "");
      const KEY_ICONS = { up: "arrowUp", down: "arrowDown", left: "arrowLeft", right: "arrowRight", enter: "enter" };
      if (KEY_ICONS[spec.key]) {
        b.innerHTML = icon(KEY_ICONS[spec.key], spec.big ? 18 : 15);
        b.setAttribute("aria-label", spec.key);
      } else {
        b.textContent = spec.label;
      }
      if (spec.mod) b.setAttribute("data-mod", spec.mod);
      // pointerdown with preventDefault, not click: it stops the button from
      // taking focus, which would otherwise dismiss the keyboard mid-typing.
      // And no focus() afterwards, deliberately — keys go straight to the PTY
      // via sendInput, so focus buys nothing, while focusing is precisely what
      // pops the iOS keyboard and its AutoFill strip open. Pressing PgUp to
      // scroll should not cost you half the screen.
      b.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        pressKeyBarButton(spec);
      });
      el.appendChild(b);
    }
    keys.appendChild(el);
  }
  renderKeyBarState();
  applyKeybarCollapsed();

  // The bar appears and disappears with orientation on a phone, and it costs
  // real rows either way, so the PTY has to be told the new geometry.
  const mq = window.matchMedia("(max-width: 500px), (max-height: 500px)");
  const onChange = () => requestAnimationFrame(() =>
    forEachPane(getLayoutRoot(), (p) => { try { p.fitNow(); } catch (_) {} }));
  if (mq.addEventListener) mq.addEventListener("change", onChange);
}

// ---------------------------------------------------------------------------
// Zen mode — hide every bar and give the terminal the whole viewport
// ---------------------------------------------------------------------------
// Stored per DEVICE, not per account, and that is deliberate: zen is worth it on
// an iPad where 90px of chrome is several rows of output, and usually not worth
// it on a large monitor. Syncing it through /api/prefs like the theme would mean
// turning it on once and losing your tab bar everywhere.
const ZEN_KEY = "wt.zen.v1";
let zenMode = false;
try { zenMode = localStorage.getItem(ZEN_KEY) === "1"; } catch (_) {}

function applyZen() {
  // On documentElement, not body: app.html sets it before the first paint, and
  // <body> does not exist yet at that point.
  document.documentElement.classList.toggle("zen", zenMode);
  // Every pane just gained or lost the height of two bars, so the cols/rows the
  // PTY thinks it has are stale. Wait a frame for layout to settle first.
  requestAnimationFrame(() => {
    forEachPane(getLayoutRoot(), (p) => { try { p.fitNow(); } catch (_) {} });
  });
}

function setZen(on) {
  zenMode = !!on;
  try { localStorage.setItem(ZEN_KEY, zenMode ? "1" : "0"); } catch (_) {}
  applyZen();
  // Leaving the keyboard up matters on iPad: toggling zen should not cost you
  // the shell you were typing into.
  if (activePane && activePane.term) { try { activePane.term.focus(); } catch (_) {} }
}

function installZen() {
  const btn = document.getElementById("zen-exit");
  if (btn) btn.addEventListener("click", (e) => { e.stopPropagation(); setZen(false); });
  applyZen();
}

// ---------------------------------------------------------------------------
// iOS viewport / soft keyboard
// ---------------------------------------------------------------------------
// On iOS Safari the layout viewport does NOT shrink when the on-screen keyboard
// appears. Only the *visual* viewport does, and the page is scrolled up behind
// the keyboard. A terminal sized to 100% (or even 100dvh) therefore keeps
// drawing its bottom rows under the keyboard, where the prompt lives.
//
// The fix is to size the app to visualViewport.height and undo the scroll the
// browser applied. Desktop browsers never enter the branch that matters: their
// visual and layout viewports agree, so --app-height simply tracks the window.
function installViewportFit() {
  const vv = window.visualViewport;
  if (!vv) return;   // older Safari — the CSS fallback of 100% still applies

  let raf = 0;
  const sync = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      raf = 0;
      // A pinch-zoom shrinks the visual viewport exactly the way a keyboard
      // does, and the two are indistinguishable by size alone — but only zoom
      // changes `scale`. Resizing the app while someone is zoomed in would
      // reflow the terminal out from under them, so leave it alone.
      if ((vv.scale || 1) > 1.01) return;
      document.documentElement.style.setProperty("--app-height", vv.height + "px");
      // iOS keeps reporting safe-area-inset-bottom as ~34px while the keyboard
      // is up, even though the home indicator is not on screen then — the
      // keyboard is. Paying that inset under the key bar wastes a whole row of
      // terminal for nothing, so flag the state and let CSS drop it.
      const keyboardUp = window.innerHeight - vv.height > 100;
      document.documentElement.classList.toggle("kb-open", keyboardUp);
      // The on-screen keyboard is up: no physical one, bring the keys back.
      if (keyboardUp) setHwKeyboard(false);
      // Safari leaves the page scrolled after the keyboard animates in, which
      // slides the tab bar off the top of the screen for good.
      if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
      // The pane is a different number of rows now; the PTY has to be told.
      forEachPane(getLayoutRoot(), (p) => p.fitDebounced());
    });
  };

  vv.addEventListener("resize", sync);
  vv.addEventListener("scroll", sync);
  // Rotation reports the old size for a frame or two on iOS, so re-sync after
  // the animation instead of trusting the first event.
  window.addEventListener("orientationchange", () => {
    sync();
    setTimeout(sync, 250);
    setTimeout(sync, 600);
  });
  sync();
}

// Shrinks the iOS keyboard accessory bar from "‹ › ✓" down to just "✓".
//
// Safari puts a toolbar above the keyboard whenever a field is focused. The ‹ ›
// arrows are only added when the DOCUMENT has more than one focusable element —
// and this page has about twenty buttons (sixteen keys, the collapse toggle, the
// tabs, the menu, the zen exit). Take them out of the tab order and the arrows
// go with them.
//
// The ✓ stays. Safari offers no way to remove it from a web page or a PWA; that
// is only possible inside a native wrapper such as Capacitor. See the notes in
// the commit message for sources.
//
// Touch only. On a desktop or an iPad with a keyboard, tabbing between controls
// is a real navigation method and must not be broken to save 40px on a phone.
// tabindex="-1" does not affect VoiceOver, which walks the accessibility tree
// rather than the tab order, so the controls stay reachable either way.
function installSingleFocusable() {
  if (!window.matchMedia(TOUCH_MQ).matches) return;

  const SEL = 'button, [href], [tabindex]:not([tabindex="-1"]), select, input';

  const drop = (el) => {
    if (!el || el.nodeType !== 1) return;
    if (el.classList && el.classList.contains("xterm-helper-textarea")) return;
    if (el.getAttribute("tabindex") !== "-1") el.setAttribute("tabindex", "-1");
  };
  // The subtree AND the node itself: a freshly inserted <div class="pane"> that
  // carries its own tabindex is never returned by its own querySelectorAll.
  const strip = (root) => {
    if (root.matches && root.matches(SEL)) drop(root);
    if (root.querySelectorAll) for (const el of root.querySelectorAll(SEL)) drop(el);
  };
  strip(document.body);

  // Panes, tabs and modals are all created after boot, so a one-shot pass would
  // only hold until the first new tab.
  new MutationObserver((records) => {
    for (const r of records) {
      for (const node of r.addedNodes) strip(node);
    }
  }).observe(document.body, { childList: true, subtree: true });
}

// Keeps the iOS status bar and the Android task-switcher card tinted to match
// the palette. app.html sets it for the first paint; this follows every change.
function applyThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  const th = currentTheme();
  meta.setAttribute("content", th.special === "eink" ? "#ffffff" : th.bg);
}

// Registering fails outright on an insecure origin, which is exactly what the
// Tailscale/LAN path is. Checking isSecureContext keeps that path quiet instead
// of throwing on every load.
function installServiceWorker() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  const register = () => navigator.serviceWorker.register("/sw.js").catch((e) => {
    console.warn("[web-terminal] service worker registration failed:", e);
  });
  // main() is an async module script that awaits the workspace fetch, so `load`
  // has almost always fired by the time we get here. Waiting for an event that
  // already happened means never registering at all.
  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}

const BG_KEY = "wt.bg.v1";
const bgSettings = { opacity: 1, image: "", blur: 0, brightness: 1 };

function loadBgSettings() {
  try {
    const v = localStorage.getItem(BG_KEY);
    if (v) Object.assign(bgSettings, JSON.parse(v));
  } catch (_) {}
}
function saveBgSettings() {
  try { localStorage.setItem(BG_KEY, JSON.stringify(bgSettings)); } catch (_) {}
}
function termTheme() {
  const th = currentTheme();
  if (th.special === "eink") {
    // Opaque white on purpose: translucency and background images turn into
    // grey mud on e-paper and wreck the contrast the mode exists for.
    return { ...TERM_THEME_EINK, background: "#ffffff" };
  }
  const t = { foreground: th.fg, cursor: th.cursor };
  XTERM_ANSI_KEYS.forEach((k, i) => { t[k] = th.ansi[i]; });
  // Gogh files carry no cursorAccent or selection colours. The cursor is drawn
  // by filling its cell with `cursor` and painting the glyph in cursorAccent, so
  // defaulting that to the background is what keeps the character legible.
  t.cursorAccent = th.extra.cursorAccent || th.bg;
  t.selectionBackground = th.extra.selectionBackground || hexAlpha(accentOf(th), 0.35);
  if (th.extra.selectionForeground) t.selectionForeground = th.extra.selectionForeground;
  const a = clamp01(bgSettings.opacity);
  t.background = `rgba(${hexToRgb(th.bg).join(",")},${a})`;
  return t;
}
function hexAlpha(hex, a) {
  return `rgba(${hexToRgb(hex).join(",")},${a})`;
}
function clamp01(n) { n = Number(n); if (!Number.isFinite(n)) return 1; return Math.max(0, Math.min(1, n)); }

function applyBgSettings() {
  const r = document.documentElement;
  r.style.setProperty("--pane-bg-alpha", String(clamp01(bgSettings.opacity)));
  if (bgSettings.image) {
    document.body.classList.add("has-bg-image");
    r.style.setProperty("--bg-image", `url("${cssEscape(bgSettings.image)}")`);
    r.style.setProperty("--bg-blur", `${Math.max(0, bgSettings.blur || 0)}px`);
    r.style.setProperty("--bg-brightness", String(Math.max(0.1, bgSettings.brightness || 1)));
  } else {
    document.body.classList.remove("has-bg-image");
    r.style.removeProperty("--bg-image");
    r.style.removeProperty("--bg-blur");
    r.style.removeProperty("--bg-brightness");
  }
  // Update theme on every live terminal so the canvas alpha matches.
  const newTheme = termTheme();
  for (const tab of tabs) {
    forEachPane(tab.layoutRoot, (p) => {
      if (p.term && p.term.options) {
        try { p.term.options.theme = newTheme; } catch (_) {}
        p.syncWebgl();
        try { p.fitNow(); } catch (_) {}
      }
    });
  }
}
// ONE way to copy, on purpose.
//
// The terminal paints into a canvas, so its selection is not a DOM selection
// and the browser cannot copy anything by itself — we must hand it the text.
// There used to be several routes stacked on top of each other, and they fought:
//
//   * navigator.clipboard.writeText() is refused outright by Chrome and Brave
//     here (`NotAllowedError: Write permission denied`), and it fails
//     asynchronously, so any fallback chained to its .catch() runs outside the
//     user gesture, where it is refused too. Result: nothing copied at all.
//   * a document-level `copy` listener looks tempting, but execCommand("copy")
//     itself fires a `copy` event, which re-entered that listener. It then read
//     the xterm selection *again* — after the hidden textarea had already stolen
//     focus and disturbed it — and overwrote the clipboard with a partial copy.
//     That is why pasting produced half the text.
//
// So: the plain, boring, universally supported route — put the text in a real
// textarea, select it, let the browser copy it. Nothing else.
//
// In particular there is NO `copy` listener calling preventDefault(). Doing that
// cancels the browser's own write and makes it our job to fill clipboardData;
// it reported success while the macOS pasteboard stayed empty. Cancelling a copy
// you asked for is how you end up with "dice Copiado y no pega nada".
//
// Beware when testing this: a headless browser has its own in-process
// clipboard, so it will happily confirm a copy that never reached the OS.
// Verify with a real window and `pbpaste`.
function copyToClipboard(text) {
  if (!text) return false;

  const ta = document.createElement("textarea");
  ta.value = text;
  // Must be on-screen and non-transparent for the engine to treat it as real
  // content, so park it under the viewport rather than hiding it.
  ta.style.cssText =
    "position:fixed;left:0;bottom:0;width:1px;height:1px;padding:0;" +
    "border:none;outline:none;box-shadow:none;background:transparent;" +
    "color:transparent;z-index:-1;";
  ta.setAttribute("aria-hidden", "true");
  ta.setAttribute("tabindex", "-1");
  document.body.appendChild(ta);

  const prev = document.activeElement;
  let ok = false;
  try {
    ta.focus({ preventScroll: true });
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    ok = document.execCommand("copy");
  } catch (_) {
    ok = false;
  } finally {
    document.body.removeChild(ta);
    // Hand the keyboard back to the terminal or the next keystroke is lost.
    try {
      if (prev && prev.focus) prev.focus({ preventScroll: true });
    } catch (_) {}
  }
  return ok;
}

// xterm pads every selected row out to the full terminal width and keeps the
// blank rows inside the drag rectangle. Copying that verbatim gives trailing
// spaces on each line and a tail of empty lines.
function tidySelection(text) {
  return String(text || "")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/, ""))
    .join("\n")
    .replace(/\n+$/, "");
}

function cssEscape(s) {
  return String(s).replace(/[\\"]/g, "\\$&").replace(/\n/g, "\\A ");
}

// xterm's own override key for "select even though the app grabbed the mouse"
// differs by platform: Option on macOS (needs macOptionClickForcesSelection),
// Shift elsewhere.
const IS_MAC = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");
// Phones and tablets have no Cmd/Ctrl to hold, so there a plain tap opens a link.
const IS_TOUCH = window.matchMedia(TOUCH_MQ).matches;
// What this device is called on the others ("also on iPhone"). An iPad's
// Safari claims to be a Mac; its touch screen gives it away.
const DEVICE_LABEL = (() => {
  const ua = navigator.userAgent || "";
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "iPad";
  if (/Android/.test(ua)) return "Android";
  if (/Macintosh/.test(ua)) return "Mac";
  if (/Windows/.test(ua)) return "Windows";
  if (/Linux/.test(ua)) return "Linux";
  return "Browser";
})();
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function linkClickOk(e) { return IS_TOUCH || (IS_MAC ? e.metaKey : e.ctrlKey); }
// Where the copy really happens matters on iOS: Safari allows
// navigator.clipboard.writeText() inside a tap and it does not steal focus
// (the hidden-textarea route raises the keyboard). Elsewhere keep the single
// execCommand path explained above.
function copyText(text) {
  if (!text) return;
  if (IS_IOS && !IS_NATIVE && navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => copyToClipboard(text));
    return;
  }
  copyToClipboard(text);
}

// ---------------------------------------------------------------------------
// Workspace = multiple tabs, each with its own layout tree of Splits + Panes.
// ---------------------------------------------------------------------------
let nextPaneId = 1;
let nextTabId = 1;
let activePane = null;

const tabs = [];          // [Tab]
let activeTabId = null;

function currentTab() { return tabs.find((t) => t.id === activeTabId) || null; }
function getLayoutRoot() { const t = currentTab(); return t ? t.layoutRoot : null; }
function setLayoutRoot(node) { const t = currentTab(); if (t) t.layoutRoot = node; }

class Tab {
  constructor(id, name, layoutRoot, custom) {
    this.id = id;
    this.name = name;
    // Named by the user (rename, or a session opened by name). Otherwise the
    // tab shows what its shell is doing: "claude · public-api".
    this.custom = custom != null ? !!custom : !/^Terminal \d+$/.test(name);
    this.layoutRoot = layoutRoot;
    this.lastActivePaneId = null;
    this.groupId = null;   // TabGroup id, or null
  }
}

// ---------------------------------------------------------------------------
// Tab groups, the way Chrome does them: a coloured, named chip in front of a
// run of tabs, which can be collapsed to just the chip. Members of a group are
// always contiguous in `tabs`; normalizeGroups() restores that after any change
// and drops groups that lost their last tab.
// ---------------------------------------------------------------------------
const GROUP_COLORS = [
  { id: "grey",   label: "Grey",   hex: "#8b949e" },
  { id: "blue",   label: "Blue",   hex: "#4c8bf5" },
  { id: "red",    label: "Red",    hex: "#e5534b" },
  { id: "yellow", label: "Yellow", hex: "#d4a72c" },
  { id: "green",  label: "Green",  hex: "#3fa55b" },
  { id: "pink",   label: "Pink",   hex: "#e0569f" },
  { id: "purple", label: "Purple", hex: "#9a6cf0" },
  { id: "cyan",   label: "Cyan",   hex: "#1fa5b5" },
  { id: "orange", label: "Orange", hex: "#e8853a" },
];
const groups = [];        // [{ id, name, color, collapsed }]
let nextGroupId = 1;

function groupHex(g) { return (GROUP_COLORS.find((c) => c.id === g.color) || GROUP_COLORS[1]).hex; }
function groupById(id) { return id == null ? null : groups.find((g) => g.id === id) || null; }
function groupOf(t) { return t ? groupById(t.groupId) : null; }
function groupTabs(g) { return tabs.filter((t) => t.groupId === g.id); }
function groupLabel(g) { return g.name || (GROUP_COLORS.find((c) => c.id === g.color) || {}).label || "Group"; }

function normalizeGroups() {
  for (const t of tabs) if (t.groupId != null && !groupById(t.groupId)) t.groupId = null;
  const out = [];
  const seen = new Set();
  for (const t of tabs) {
    if (t.groupId == null) { out.push(t); continue; }
    if (seen.has(t.groupId)) continue;
    seen.add(t.groupId);
    for (const u of tabs) if (u.groupId === t.groupId) out.push(u);
  }
  tabs.splice(0, tabs.length, ...out);
  for (let i = groups.length - 1; i >= 0; i--) {
    if (!tabs.some((t) => t.groupId === groups[i].id)) groups.splice(i, 1);
  }
}

function commitTabs() {
  normalizeGroups();
  renderTabBar();
  saveWorkspace();
}

// A colour no other group is using yet, like Chrome's round-robin.
function freeGroupColor() {
  const used = new Set(groups.map((g) => g.color));
  const free = GROUP_COLORS.find((c) => c.id !== "grey" && !used.has(c.id));
  return (free || GROUP_COLORS[1 + (groups.length % (GROUP_COLORS.length - 1))]).id;
}

function createGroup(tabIds, opts) {
  opts = opts || {};
  const g = { id: nextGroupId++, name: opts.name || "", color: opts.color || freeGroupColor(), collapsed: false };
  groups.push(g);
  for (const id of tabIds) { const t = tabs.find((x) => x.id === id); if (t) t.groupId = g.id; }
  commitTabs();
  return g;
}

// Put a tab in group `groupId` (at the group's end), or take it out (null:
// it lands right after the group, so it does not jump across the bar).
function setTabGroup(tabId, groupId) {
  const t = tabs.find((x) => x.id === tabId);
  if (!t || t.groupId === groupId) return;
  const anchorGroup = groupById(groupId != null ? groupId : t.groupId);
  t.groupId = groupId;
  if (anchorGroup) {
    tabs.splice(tabs.indexOf(t), 1);
    let last = -1;
    tabs.forEach((u, i) => { if (u.groupId === anchorGroup.id) last = i; });
    tabs.splice(last + 1, 0, t);
  }
  const g = groupById(groupId);
  if (g) g.collapsed = false;
  commitTabs();
}

function setGroupCollapsed(g, collapsed) {
  g.collapsed = collapsed;
  // Chrome moves you off a tab it folds away; with nothing else to show, the
  // active tab simply stays visible next to the chip.
  const cur = currentTab();
  if (collapsed && cur && cur.groupId === g.id) {
    const i = tabs.indexOf(cur);
    const visible = (t) => t.groupId !== g.id && !(groupOf(t) && groupOf(t).collapsed);
    const next = tabs.slice(i + 1).find(visible) || tabs.slice(0, i).reverse().find(visible);
    if (next) { activateTab(next.id); }
  }
  commitTabs();
}

function ungroup(g) {
  for (const t of groupTabs(g)) t.groupId = null;
  commitTabs();
}

function closeGroup(g) {
  const members = groupTabs(g);
  if (members.length >= tabs.length) { alert("A group holding every tab cannot be closed: one tab must stay."); return; }
  const what = members.length === 1 ? "its tab" : `its ${members.length} tabs`;
  if (!confirm(`Close the group "${groupLabel(g)}" and ${what}? Their shells end.`)) return;
  for (const t of members) closeTab(t.id);
}

function newTabInGroup(g) {
  const t = createTab();
  setTabGroup(t.id, g.id);
  activateTab(t.id);
}

// Tabs the keyboard and the bar can reach: not folded inside a collapsed group
// (the active one always is).
function tabIsShown(t) {
  const g = groupOf(t);
  return !g || !g.collapsed || t.id === activeTabId;
}

class Pane {
  constructor(initialSessionId) {
    this.id = nextPaneId++;
    this.sessionId = initialSessionId || null;   // restored from layout, or null for fresh
    // Shell integration state (see shell-integration/zsh/integration.zsh).
    this.cwd = null;
    this.cmd = null;
    this.running = false;
    this.cmdStartedAt = 0;
    this.lastExit = null;
    this.unseen = false;
    this.promptMarkers = [];
    // A fresh shell opens where the user is working.
    this.initialCwd = !initialSessionId && activePane ? activePane.cwd : null;
    this.parent = null;
    this.term = null;
    this.fit = null;
    this.ws = null;
    this.ro = null;
    this.lastCols = 80;
    this.lastRows = 24;
    this.disposed = false;

    this.el = document.createElement("div");
    this.el.className = "pane";
    this.el.tabIndex = 0;

    const bar = document.createElement("div");
    bar.className = "pane-bar";

    this.titleEl = document.createElement("div");
    this.titleEl.className = "pane-title";
    this.titleEl.textContent = `term ${this.id}`;
    bar.appendChild(this.titleEl);

    const spacer = document.createElement("div");
    spacer.className = "spacer";
    bar.appendChild(spacer);

    bar.appendChild(btn("icon:splitRight", IS_MAC ? "Split right (Cmd+D)" : "Split right (Ctrl+Shift+D)", () => splitPane(this, "row")));
    bar.appendChild(btn("icon:splitDown", IS_MAC ? "Split down (Cmd+Shift+D)" : "Split down (Ctrl+Shift+E)", () => splitPane(this, "col")));
    const closeBtn = btn("icon:x", "Close pane (tap twice)", () => {
      if (confirmCloseTap(closeBtn)) closePane(this);
    }, "danger");
    bar.appendChild(closeBtn);

    this.el.appendChild(bar);

    const body = document.createElement("div");
    body.className = "pane-body";
    this.host = document.createElement("div");
    this.host.className = "term-host";
    body.appendChild(this.host);
    this.el.appendChild(body);

    this.statusEl = document.createElement("div");
    this.statusEl.className = "pane-status";
    this.el.appendChild(this.statusEl);

    this.el.addEventListener("mousedown", () => setActive(this), true);
    this.el.addEventListener("focusin", () => setActive(this));
    this.installImageDrop();

    // Touch: a tap has to both select the pane and focus the terminal, because
    // focusing xterm's hidden textarea is the only thing that raises the
    // on-screen keyboard. Without this the app opens on an iPad and there is no
    // way to type into it.
    //
    // Passive, and deliberately not preventDefault(): xterm needs the touch
    // events for its own scrolling and selection, and swallowing them here
    // would trade a keyboard for a terminal you cannot scroll.
    // A TAP focuses; a DRAG must not. Focusing a textarea on iOS opens the
    // keyboard and makes Safari scroll the field back into view — so focusing at
    // the end of every touch meant that scrolling up through output snapped you
    // straight back to the bottom. Which reads, correctly, as "scrolling is
    // broken". Track the movement and only focus if the finger stayed put.
    this.el.addEventListener("touchstart", (e) => {
      setActive(this);
      this.el.classList.add("touch-active");
      const t = e.touches && e.touches[0];
      this._tapFrom = t ? { x: t.clientX, y: t.clientY } : null;
    }, { passive: true });
    this.el.addEventListener("touchmove", (e) => {
      const from = this._tapFrom;
      const t = e.touches && e.touches[0];
      if (!from || !t) return;
      // 10px of slop: a finger never holds perfectly still on a tap.
      if (Math.abs(t.clientX - from.x) + Math.abs(t.clientY - from.y) > 10) this._tapFrom = null;
    }, { passive: true });
    this.el.addEventListener("touchend", () => {
      this.el.classList.remove("touch-active");
      const from = this._tapFrom;
      this._tapFrom = null;
      if (!from) return;   // it was a scroll gesture — leave the keyboard alone
      try { this.term && this.term.focus(); } catch (_) {}
    }, { passive: true });

    this.installTouchScroll();
    this.installPinchZoom();
    installContextMenu(this);
  }

  // Two fingers pinch the font size, for this device only (prefs are per
  // device). Applied while the fingers move, in whole pixels, at most every
  // 60ms: each step refits the terminal and resizes the shell.
  installPinchZoom() {
    if (!IS_TOUCH) return;
    let d0 = 0, base = 0, last = 0, timer = null, want = 0;
    const dist = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    const apply = () => {
      timer = null;
      if (want && want !== prefs.fontSize) { setFont({ fontSize: want }); this.flashStatus(`Font ${want}px`); }
      last = performance.now();
    };
    this.host.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 2) return;
      d0 = dist(e);
      base = prefs.fontSize;
    }, { passive: true });
    this.host.addEventListener("touchmove", (e) => {
      if (e.touches.length !== 2 || !d0) return;
      e.preventDefault();
      want = Math.max(FONT_SIZE_MIN, Math.min(FONT_SIZE_MAX, Math.round(base * dist(e) / d0)));
      if (want === prefs.fontSize || timer) return;
      timer = setTimeout(apply, Math.max(0, 60 - (performance.now() - last)));
    }, { passive: false });
    const end = (e) => {
      if (!d0 || (e.touches && e.touches.length >= 2)) return;
      d0 = 0;
      if (timer) { clearTimeout(timer); apply(); }
    };
    this.host.addEventListener("touchend", end, { passive: true });
    this.host.addEventListener("touchcancel", end, { passive: true });
  }

  // "connected" is the normal state and not worth a row of the screen: the
  // status line only shows for problems and brief messages.
  setStatus(text, isError) {
    this.statusEl.textContent = text;
    this.statusEl.classList.toggle("error", !!isError);
    this.statusEl.classList.toggle("quiet", text === "connected" && !isError);
    this._baseStatus = text;
  }

  // Full-screen apps can grab the mouse (DECSET 1000/1002/1003/1006). While
  // that is on, a drag is delivered to the application and selects nothing —
  // Claude Code does exactly this, which is why copying "worked outside Claude
  // and not inside". Watch the stream so we can tell the user what to do.
  trackMouseGrab(chunk) {
    if (chunk.indexOf("\x1b[?") === -1) return;
    const re = /\x1b\[\?([0-9;]+)([hl])/g;
    let m;
    while ((m = re.exec(chunk)) !== null) {
      const on = m[2] === "h";
      for (const mode of m[1].split(";")) {
        if (mode === "1000" || mode === "1002" || mode === "1003") {
          this.mouseGrab = on;
        }
      }
    }
  }

  // Called when a drag ends. If the app has the mouse and the user did not hold
  // the override key, nothing got selected — say why instead of leaving them
  // dragging in vain.
  hintIfMouseGrabbed(dragged, hadOverride) {
    if (!this.mouseGrab || !dragged || hadOverride) return;
    if (this.term && this.term.hasSelection && this.term.hasSelection()) return;
    const key = IS_MAC ? "⌥ Option" : "Shift";
    this.flashStatus(`This app uses the mouse · hold ${key} and drag to select`, false, 4000);
  }

  // Put xterm.js back into "plain shell" mode without touching the scrollback:
  // leave the alternate screen, stop mouse / focus / bracketed-paste reporting,
  // show the cursor and clear any lingering text attributes. Written locally,
  // never sent to the PTY.
  resetTerminalModes() {
    if (!this.term) return;
    try {
      this.term.write("\x1b[?1049l\x1b[?1000l\x1b[?1002l\x1b[?1003l\x1b[?1006l\x1b[?1004l\x1b[?2004l\x1b[?25h\x1b[0m");
    } catch (_) {}
    this.mouseGrab = false;
  }

  // Show a message for a moment, then put the usual status line back.
  flashStatus(text, isError, ms) {
    const base = this._baseStatus != null ? this._baseStatus : this.statusEl.textContent;
    this.statusEl.textContent = text;
    this.statusEl.classList.toggle("error", !!isError);
    this.statusEl.classList.remove("quiet");
    if (this._flashTimer) clearTimeout(this._flashTimer);
    this._flashTimer = setTimeout(() => {
      this._flashTimer = null;
      this.setStatus(base, false);
    }, ms || 1800);
  }

  loadAddons() {
    if (!XtermAddons) return;
    const A = XtermAddons;
    // Emoji and CJK take two cells; the default (Unicode 6) tables get many of
    // them wrong, which shifts everything after them on the line.
    try {
      this.term.loadAddon(new A.Unicode11());
      this.term.unicode.activeVersion = "11";
    } catch (_) {}
    try {
      this.term.loadAddon(new A.WebLinks((e, uri) => {
        // Plain click would fight selection and TUIs with mouse tracking;
        // require the platform modifier, like native terminals do.
        if (!linkClickOk(e)) return;
        openLink(uri);
      }, {
        // Say how to open it: plain click selects, like any terminal.
        hover: () => { if (!IS_TOUCH) this.host.title = (IS_MAC ? "⌘" : "Ctrl") + "+click to open the link"; },
        leave: () => { this.host.title = ""; },
      }));
    } catch (_) {}
    try { installFileLinks(this); } catch (_) {}
    try {
      this.search = new A.Search();
      this.term.loadAddon(this.search);
    } catch (_) { this.search = null; }
    // OSC 52: lets vim/tmux/Claude Code put text on the clipboard. Write-only:
    // a process in the shell must never be able to READ the browser clipboard.
    // The constructor is (base64, provider) despite what the 0.1.0 typings
    // say; passing the provider first silently falls back to the default one,
    // which DOES read the clipboard.
    try {
      const pane = this;
      this.term.loadAddon(new A.Clipboard(undefined, {
        readText: () => "",
        writeText: async (_sel, text) => {
          if (!text) return;
          let ok = false;
          // Inside the iOS app (ios/): hand it to UIPasteboard directly.
          const native = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.wtClipboard;
          if (native) {
            try { native.postMessage(text); ok = true; } catch (_) {}
          }
          try {
            if (!ok && navigator.clipboard && window.isSecureContext) {
              await navigator.clipboard.writeText(text);
              ok = true;
            }
          } catch (_) {}
          // Insecure origin (LAN by IP) or permission refused: the keystroke
          // that made the app copy usually still counts as user activation.
          if (!ok) ok = copyToClipboard(text);
          pane.flashStatus(
            ok ? `Copied by the app · ${text.length} characters` : "The app tried to copy, but the browser blocked it",
            !ok,
          );
        },
      }));
    } catch (_) {}
    try {
      this.serializer = new A.Serialize();
      this.term.loadAddon(this.serializer);
    } catch (_) { this.serializer = null; }
    this.installProgress();
    this.syncWebgl();
  }

  // Inline images: Sixel and the iTerm2 protocol (imgcat, chafa, yazi…).
  // The addon hooks the renderer that is active when it loads, so it must be
  // (re)loaded after every renderer switch — syncWebgl() calls this. Capped so
  // a runaway stream cannot eat the tab's memory.
  reloadImageAddon() {
    if (!XtermAddons || !this.term) return;
    try { this.imageAddon && this.imageAddon.dispose(); } catch (_) {}
    try {
      this.imageAddon = new XtermAddons.Image({ storageLimit: 64, pixelLimit: 16777216 });
      this.term.loadAddon(this.imageAddon);
    } catch (_) { this.imageAddon = null; }
  }

  // OSC 9;4 progress (ConEmu / Windows Terminal convention, used by winget,
  // some build tools, and Claude Code-style CLIs): ESC ] 9 ; 4 ; state ; pct BEL.
  // state 0 = clear, 1 = normal, 2 = error, 3 = indeterminate, 4 = paused.
  // Shown as a thin bar on top of the pane and a percentage on its tab. Other
  // OSC 9 payloads (plain notifications) are left alone.
  installProgress() {
    const P = this.term.parser;
    try {
      // OSC 9: "4;state;pct" is a progress report; anything else is a
      // notification (iTerm2 style; Claude Code uses it).
      P.registerOscHandler(9, (data) => {
        const m = /^4;(\d)(?:;(\d{1,3}))?/.exec(data);
        if (m) {
          const state = Number(m[1]);
          const pct = Math.max(0, Math.min(100, Number(m[2] || 0)));
          this.setProgress(state === 0 ? null : { state, pct });
        } else if (data.trim()) {
          notify(this, data.trim().slice(0, 200), "", true);
        }
        return true;
      });
      // OSC 777;notify;title;body (rxvt / Ghostty / WezTerm style).
      P.registerOscHandler(777, (data) => {
        const m = /^notify;([^;]*);?(.*)$/s.exec(data);
        if (m) notify(this, m[1].slice(0, 120), m[2].slice(0, 300), true);
        return true;
      });
      // OSC 7: current directory, as file://host/path.
      P.registerOscHandler(7, (data) => {
        try {
          const u = new URL(data);
          if (u.protocol === "file:") { this.cwd = decodeURIComponent(u.pathname); scheduleTabRender(); }
        } catch (_) {}
        return true;
      });
      // OSC 133: A prompt start · C;cmd=… command started · D;code finished.
      P.registerOscHandler(133, (data) => {
        const kind = data[0];
        if (kind === "A") {
          this.atPrompt = true;
          const mk = this.term.registerMarker(0);
          if (mk) this.promptMarkers.push(mk);
          if (this.promptMarkers.length > 500) this.promptMarkers.splice(0, this.promptMarkers.length - 500);
        } else if (kind === "C") {
          this.atPrompt = false;
          this.clearPrediction();
          const m = /cmd=([^;]*)/.exec(data);
          let cmd = null;
          try { cmd = m ? decodeURIComponent(m[1]) : null; } catch (_) {}
          this.cmd = cmd;
          this.running = true;
          this.cmdStartedAt = Date.now();
          scheduleTabRender();
        } else if (kind === "D") {
          const code = Number(data.split(";")[1]);
          const took = this.cmdStartedAt ? Date.now() - this.cmdStartedAt : 0;
          const was = this.cmd;
          this.running = false;
          this.lastExit = Number.isFinite(code) ? code : null;
          this.failedUnseen = this.lastExit ? !this.isOnScreen() : false;
          this.cmd = null;
          scheduleTabRender();
          if (was && took > LONG_COMMAND_MS) {
            const ok = !this.lastExit;
            notify(this, `${was} ${ok ? "finished" : "failed (" + this.lastExit + ")"}`,
              `Took ${fmtDuration(took)}`, false);
          }
        }
        return true;
      });
      this.term.onBell(() => { if (!this.isOnScreen()) notify(this, "Bell", "", false); });
    } catch (_) {}
  }

  // Acknowledge received output (flow control): every 8K characters, or
  // shortly after the last message, so the server always learns we caught up.
  countRx(ws, d) {
    if (!d || ws !== this.ws) return;
    this._rx += d.length;
    const send = () => {
      this._ackTimer = null;
      if (this.ws !== ws || ws.readyState !== WebSocket.OPEN || this._rx === this._rxAcked) return;
      this._rxAcked = this._rx;
      try { ws.send(JSON.stringify({ t: "ack", n: this._rx })); } catch (_) {}
    };
    if (this._rx - this._rxAcked >= 8192) { clearTimeout(this._ackTimer); send(); }
    else if (!this._ackTimer) this._ackTimer = setTimeout(send, 100);
  }

  // The server sends a Web Push only for terminals nobody is watching, so it
  // has to be told. "Watching" = on screen and, outside the apps (whose focus
  // is unreliable), the window has focus.
  reportVisibility() {
    const ws = this.ws;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    const v = this.isOnScreen() && (IS_NATIVE || document.hasFocus());
    if (this._visSent === v) return;
    this._visSent = v;
    try { ws.send(JSON.stringify({ t: "vis", v })); } catch (_) {}
  }

  // Visible right now: its tab is the active one and the page is in front.
  isOnScreen() {
    if (document.hidden) return false;
    const t = tabOfPane(this);
    return !!t && t.id === activeTabId;
  }

  // ---- Predictive echo (mosh-style, deliberately narrow) ------------------
  // On a slow link every typed letter waits a full round trip before it shows.
  // At the shell prompt — and only there, known from OSC 133 (after A, before
  // C), so never in a password prompt or inside Claude Code — show typed
  // characters at once, faint and underlined, as an overlay; the real echo
  // replaces them as it arrives. Anything unusual (Enter, arrows, a paste,
  // the alternate screen, mouse-tracking apps) just drops the prediction.
  canPredict() {
    const t = this.term;
    return !!t && this.atPrompt && (this.rtt || LAST_RTT) >= PREDICT_MIN_RTT &&
      t.buffer.active.type === "normal" && t.modes.mouseTrackingMode === "none" &&
      t.buffer.active.viewportY === t.buffer.active.baseY;
  }

  predict(d) {
    if (!this.canPredict()) { this.clearPrediction(); return; }
    if (d === "\x7f") {                       // Backspace
      if (this.pred) { this.pred = this.pred.slice(0, -1); this.renderPrediction(); }
      return;
    }
    if (/^[\x20-\x7e]{1,3}$/.test(d)) {        // typing (not a paste)
      this.pred = (this.pred || "") + d;
      this.renderPrediction();
      clearTimeout(this._predTimer);
      // No echo at all (the app turned it off): stop showing anything.
      this._predTimer = setTimeout(() => this.clearPrediction(), PREDICT_TIMEOUT_MS);
      return;
    }
    this.clearPrediction();
  }

  // Server output arrived: drop the predicted characters it has now drawn.
  reconcilePrediction(d) {
    if (!this.pred) return;
    const text = d.replace(/\x1b\[[0-9;?]*[ -\/]*[@-~]|\x1b\][^\x07\x1b]*(\x07|\x1b\\)|\x1b[@-_]|[\x00-\x1f]/g, "");
    let p = this.pred;
    for (const ch of text) {
      if (!p) break;
      if (ch === p[0]) p = p.slice(1);
    }
    this.pred = p;
    if (p) this.renderPrediction(); else this.clearPrediction();
  }

  renderPrediction() {
    const t = this.term;
    if (!this.pred || !t || !t.element) { this.clearPrediction(); return; }
    let cell;
    try { cell = t._core._renderService.dimensions.css.cell; } catch (_) {}
    const screen = t.element.querySelector(".xterm-screen");
    const body = this.host.parentElement;
    const b = t.buffer.active;
    if (!cell || !cell.width || !screen || b.cursorX + this.pred.length >= t.cols) { this.clearPrediction(); return; }
    if (!this.predEl) {
      this.predEl = document.createElement("span");
      this.predEl.className = "wt-predict";
      body.appendChild(this.predEl);
    }
    const sr = screen.getBoundingClientRect(), br = body.getBoundingClientRect();
    const el = this.predEl;
    el.textContent = this.pred;
    el.style.left = (sr.left - br.left + b.cursorX * cell.width) + "px";
    el.style.top = (sr.top - br.top + b.cursorY * cell.height) + "px";
    el.style.height = cell.height + "px";
    el.style.lineHeight = cell.height + "px";
    el.style.fontFamily = t.options.fontFamily;
    el.style.fontSize = t.options.fontSize + "px";
    el.style.letterSpacing = Math.max(0, cell.width - measureCharWidth(t.options.fontFamily, t.options.fontSize)) + "px";
    el.style.color = (t.options.theme && t.options.theme.foreground) || "#ddd";
    el.style.background = (t.options.theme && t.options.theme.background) || "#000";
    el.hidden = false;
  }

  clearPrediction() {
    this.pred = "";
    clearTimeout(this._predTimer);
    if (this.predEl) this.predEl.hidden = true;
  }

  // Cmd+↑ / Cmd+↓: scroll to the previous / next prompt (OSC 133;A marks).
  jumpPrompt(dir) {
    if (!this.term) return;
    const marks = this.promptMarkers.filter((m) => !m.isDisposed && m.line >= 0);
    this.promptMarkers = marks;
    const top = this.term.buffer.active.viewportY;
    const target = dir < 0
      ? marks.map((m) => m.line).filter((l) => l < top).pop()
      : marks.map((m) => m.line).find((l) => l > top);
    if (target != null) this.term.scrollToLine(target);
    else if (dir > 0) this.term.scrollToBottom();
  }

  setProgress(p) {
    const prev = this.progress;
    this.progress = p;
    if (!this.progressEl) {
      this.progressEl = document.createElement("div");
      this.progressEl.className = "pane-progress";
      this.host.parentElement.appendChild(this.progressEl);
    }
    const el = this.progressEl;
    el.hidden = !p;
    if (p) {
      el.dataset.state = String(p.state);
      el.style.setProperty("--pct", (p.state === 3 ? 100 : p.pct) + "%");
    }
    const changed = !prev !== !p || (p && prev && (p.pct !== prev.pct || p.state !== prev.state));
    if (changed) renderTabBar();
  }

  // Whole buffer (scrollback included) as a standalone HTML page, colours kept.
  exportHtml() {
    if (!this.serializer) { this.flashStatus("Export is not available with this renderer", true); return; }
    let html;
    try { html = this.serializer.serializeAsHTML({ includeGlobalBackground: true }); } catch (_) { return; }
    const doc = "<!doctype html><meta charset=\"utf-8\"><title>web-terminal export</title>" +
      "<style>body{margin:0;background:#000}pre{margin:0;padding:12px;font:13px ui-monospace,monospace}</style>" + html;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
    const name = (currentTab() && currentTab().name) || "terminal";
    a.download = name.replace(/[^\w.-]+/g, "_") + "-" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "") + ".html";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    this.flashStatus("Terminal exported as HTML", false, 2500);
  }

  // GPU rendering is far smoother for TUIs (Claude Code, htop), but the WebGL
  // canvas cannot show the translucent background or image, so it is only used
  // while the background is fully opaque. Browsers also cap live WebGL
  // contexts (~16): on context loss the pane drops back to the DOM renderer.
  syncWebgl() {
    if (!XtermAddons || !this.term) return;
    const want = clamp01(bgSettings.opacity) >= 1 && !bgSettings.image;
    const had = !!this.webgl;
    this._syncWebglRenderer(want);
    if (!this.imageAddon || had !== !!this.webgl) this.reloadImageAddon();
  }

  _syncWebglRenderer(want) {
    if (want && !this.webgl) {
      try {
        const gl = new XtermAddons.Webgl();
        try {
          gl.onAddTextureAtlasCanvas((c) => { _atlasCanvases.add(c); checkAtlasBudget(); });
          gl.onRemoveTextureAtlasCanvas && gl.onRemoveTextureAtlasCanvas((c) => _atlasCanvases.delete(c));
        } catch (_) {}
        gl.onContextLoss(() => {
          try { gl.dispose(); } catch (_) {}
          if (this.webgl === gl) { this.webgl = null; this.reloadImageAddon(); }
        });
        this.term.loadAddon(gl);
        this.webgl = gl;
      } catch (_) { this.webgl = null; }
    } else if (!want && this.webgl) {
      try { this.webgl.dispose(); } catch (_) {}
      this.webgl = null;
    }
  }

  // Upload images (drop, paste, or the phone's 📎) and type their paths into
  // the terminal. term.paste() wraps them in bracketed paste when the app asked
  // for it, which is how Claude Code recognises a dropped image.
  async uploadImages(files) {
    const imgs = [...files].filter((f) => f && /^image\//.test(f.type));
    if (!imgs.length) {
      this.flashStatus("Only images can be dropped (png, jpg, gif, webp, heic)", true, 3000);
      return;
    }
    const paths = [];
    for (let i = 0; i < imgs.length; i++) {
      const f = imgs[i];
      this.flashStatus(`Uploading image ${i + 1}/${imgs.length}…`, false, 60000);
      try {
        const r = await fetch("/api/upload", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": f.type, "X-WT-Upload": "1" },
          body: f,
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.path) throw new Error(j.error || `HTTP ${r.status}`);
        paths.push(j.path);
      } catch (err) {
        this.flashStatus(`Could not upload the image: ${err.message}`, true, 4000);
        return;
      }
    }
    try { this.term.paste(paths.join(" ") + " "); } catch (_) {}
    try { this.term.focus(); } catch (_) {}
    this.flashStatus(paths.length === 1 ? `Image ready · ${paths[0]}` : `${paths.length} images ready`, false, 3000);
  }

  installImageDrop() {
    // Paste: capture phase on the pane, so an image never reaches xterm's own
    // (text-only) paste handler. Text pastes fall through untouched.
    this.el.addEventListener("paste", (e) => {
      const files = e.clipboardData ? [...e.clipboardData.files] : [];
      if (!files.some((f) => /^image\//.test(f.type))) return;
      e.preventDefault(); e.stopPropagation();
      this.uploadImages(files);
    }, true);

    const hasFiles = (e) => e.dataTransfer && [...e.dataTransfer.types].includes("Files");
    let depth = 0;
    this.el.addEventListener("dragenter", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (depth++ === 0) this.el.classList.add("drop-target");
    });
    this.el.addEventListener("dragover", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    });
    this.el.addEventListener("dragleave", (e) => {
      if (!hasFiles(e)) return;
      if (--depth <= 0) { depth = 0; this.el.classList.remove("drop-target"); }
    });
    this.el.addEventListener("drop", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault(); e.stopPropagation();
      depth = 0;
      this.el.classList.remove("drop-target");
      setActive(this);
      this.uploadImages(e.dataTransfer.files);
    });
  }

  // Re-apply the current font and make xterm re-measure the cell (it only does
  // so when the option changes, hence the detour) and redraw its glyph cache.
  refreshFont() {
    if (!this.term || !this.term.options) return;
    const f = currentFont();
    try {
      this.term.options.fontFamily = "monospace";
      this.term.options.fontFamily = f.stack;
      this.term.options.fontSize = prefs.fontSize;
    } catch (_) {}
    try { this.term.clearTextureAtlas && this.term.clearTextureAtlas(); } catch (_) {}
    try { this.fitNow(); } catch (_) {}
  }

  // Find bar over the terminal (Cmd+F on macOS, Ctrl+Shift+F elsewhere, since
  // Ctrl+F belongs to the shell). Enter = next, Shift+Enter = previous.
  openSearch() {
    if (!this.search) {
      this.flashStatus("Search is not available with this renderer", true);
      return;
    }
    if (this.searchEl) {
      this.searchInput.focus();
      this.searchInput.select();
      return;
    }
    const box = document.createElement("div");
    box.className = "pane-search";
    const input = document.createElement("input");
    input.type = "search";
    input.placeholder = "Find…";
    input.setAttribute("aria-label", "Find in terminal");
    input.autocapitalize = "off";
    input.spellcheck = false;
    const count = document.createElement("span");
    count.className = "pane-search-count";
    const prev = btn("icon:chevronUp", "Anterior (Shift+Enter)", () => run(false));
    const next = btn("icon:chevronDown", "Siguiente (Enter)", () => run(true));
    const close = btn("icon:x", "Close (Esc)", () => this.closeSearch());
    box.append(input, count, prev, next, close);
    this.host.parentElement.appendChild(box);
    this.searchEl = box;
    this.searchInput = input;

    const decorations = {
      matchBackground: "#d2992266", activeMatchBackground: "#f0b429",
      matchOverviewRuler: "#d29922", activeMatchColorOverviewRuler: "#f0b429",
    };
    const run = (forward, incremental) => {
      const q = input.value;
      if (!q) { this.search.clearDecorations(); count.textContent = ""; return; }
      const opts = { caseSensitive: false, incremental: !!incremental, decorations };
      const found = forward ? this.search.findNext(q, opts) : this.search.findPrevious(q, opts);
      if (!found) count.textContent = "0";
    };
    this._searchResults = this.search.onDidChangeResults(({ resultIndex, resultCount }) => {
      count.textContent = resultCount ? `${resultIndex + 1}/${resultCount}` : "0";
    });
    input.addEventListener("input", () => run(true, true));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); run(!e.shiftKey); }
      else if (e.key === "Escape") { e.preventDefault(); this.closeSearch(); }
    });
    input.focus();
  }

  closeSearch() {
    if (!this.searchEl) return;
    try { this.search.clearDecorations(); } catch (_) {}
    try { this._searchResults && this._searchResults.dispose(); } catch (_) {}
    this.searchEl.remove();
    this.searchEl = null;
    this.searchInput = null;
    try { this.term.focus(); } catch (_) {}
  }

  start() {
    this.term = new TerminalCtor({
      fontSize: prefs.fontSize,
      fontFamily: currentFont().stack,
      theme: termTheme(),
      cursorBlink: true,
      allowProposedApi: true,
      allowTransparency: true,    // required for rgba theme.background to render see-through
      scrollback: 5000,
      convertEol: false,

      // Full-screen TUIs (vim, htop, less) turn on mouse tracking, and then the
      // terminal hands drags to the app instead of selecting text. On macOS
      // xterm only lets Option+drag override that, and only with this enabled —
      // without it there is no way to select anything in those apps.
      macOptionClickForcesSelection: true,
      // OSC 8 hyperlinks (Claude Code, ls --hyperlink, gh). xterm's default
      // asks with confirm(), which the iOS/Mac app never shows: links did
      // nothing there. Same rule as plain URLs: Cmd/Ctrl+click opens.
      linkHandler: {
        activate: (e, uri) => { if (linkClickOk(e)) openLink(uri); },
        hover: () => { if (this.host && !IS_TOUCH) this.host.title = (IS_MAC ? "⌘" : "Ctrl") + "+click to open the link"; },
        leave: () => { if (this.host) this.host.title = ""; },
        allowNonHttpProtocols: false,
      },
    });
    if (FitAddonCtor) {
      this.fit = new FitAddonCtor();
      this.term.loadAddon(this.fit);
    }
    this.term.open(this.host);
    this.loadAddons();
    fontReady(currentFont()).then(() => this.refreshFont());
    this.hardenInputElement();
    this.installDragRepair();
    this.installWheelScroll();
    try { this.term.focus(); } catch (_) {}

    // Watch drags so we can explain a selection that never happens.
    this.host.addEventListener("mousedown", (e) => {
      this._dragFrom = { x: e.clientX, y: e.clientY, alt: e.altKey, shift: e.shiftKey };
    });

    // The iOS/Mac app copies with its own Edit → Copy (⌘C), which never
    // reaches the page; keep it told what is selected.
    if (IS_NATIVE) {
      let selTimer = null;
      this.term.onSelectionChange(() => {
        clearTimeout(selTimer);
        selTimer = setTimeout(() => {
          const sel = this.term.hasSelection() ? tidySelection(this.term.getSelection()) : "";
          nativePost({ type: "selection", text: sel.slice(0, 2000000) });
        }, 120);
      });
    }
    this.host.addEventListener("mouseup", (e) => {
      const from = this._dragFrom;
      this._dragFrom = null;
      if (!from) return;
      const moved = Math.abs(e.clientX - from.x) + Math.abs(e.clientY - from.y);
      const override = IS_MAC ? from.alt || e.altKey : from.shift || e.shiftKey;
      this.hintIfMouseGrabbed(moved > 20, override);
    });

    // --- copying -----------------------------------------------------------
    //
    // Cmd+C (macOS) or Ctrl+Shift+C elsewhere. This keydown is the ONLY place
    // that ever writes to the clipboard — see copyToClipboard() for why there
    // is deliberately no `copy` listener and no navigator.clipboard call.
    try {
      this.term.attachCustomKeyEventHandler((e) => {
        // Shift+Enter (or Option+Enter) = a line break without submitting.
        // xterm sends a bare CR for both, the same as Enter, so there was no
        // way to type a second line. ESC CR is what Claude Code reads as
        // "newline" and what zsh binds to self-insert-unmeta (inserts a LF).
        if (e.key === "Enter" && (e.shiftKey || e.altKey) && !e.ctrlKey && !e.metaKey && !e.isComposing) {
          if (e.type === "keydown") { e.preventDefault(); this.sendInput("\x1b\r"); }
          return false;
        }

        // Option+←/→ jumps a word. xterm 5 did this itself (ESC b / ESC f on
        // a Mac, Ctrl+arrow elsewhere); xterm 6 dropped it and sends
        // ESC[1;3D, which zsh does not bind, so it printed junk instead.
        if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && e.altKey &&
            !e.ctrlKey && !e.metaKey && !e.shiftKey) {
          if (e.type === "keydown") {
            e.preventDefault();
            const left = e.key === "ArrowLeft";
            this.sendInput(IS_MAC ? (left ? "\x1bb" : "\x1bf") : (left ? "\x1b[1;5D" : "\x1b[1;5C"));
          }
          return false;
        }

        if (e.type !== "keydown") return true;

        // The phone key bar's CTRL/ALT are sticky: they arm here and apply to
        // the NEXT key, which usually comes from the on-screen keyboard rather
        // than from the bar. xterm allows exactly one custom handler, so this
        // has to live inside the copy handler rather than beside it.
        const modified = consumeStickyMods(e);
        if (modified !== null) {
          this.sendInput(modified);
          return false;
        }

        if (e.key !== "c" && e.key !== "C") return true;

        const macCopy = e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey;
        const otherCopy = e.ctrlKey && e.shiftKey && !e.metaKey && !e.altKey;
        if (!macCopy && !otherCopy) return true;

        // With nothing selected, let the key through: Cmd+C is a no-op in the
        // shell and Ctrl+Shift+C likewise, but Ctrl+C must still interrupt.
        const sel = this.term && this.term.getSelection ? this.term.getSelection() : "";
        if (!sel) return true;

        // Read the selection ONCE, here, before anything can disturb it, and
        // copy synchronously so the keydown's user activation still applies.
        const text = tidySelection(sel);
        const ok = copyToClipboard(text);
        // Say what happened. A copy that silently does nothing is the worst
        // outcome: you only find out when you paste somewhere else.
        this.flashStatus(
          ok ? `Copied · ${text.length} characters` : "Could not copy",
          !ok,
        );
        e.preventDefault();
        return false;
      });
    } catch (_) {}

    // Wait one frame so layout settles, then fit and connect.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      this.fitNow();
      this.connect();
    }));

    // Re-fit whenever the host resizes.
    this.ro = new ResizeObserver(() => this.fitDebounced());
    this.ro.observe(this.host);
  }

  fitDebounced() {
    if (this._fitTimer) cancelAnimationFrame(this._fitTimer);
    this._fitTimer = requestAnimationFrame(() => {
      this._fitTimer = 0;
      this.fitNow();
    });
  }

  measureCharSize() {
    // Build a probe element that mimics the terminal's font. It must track the
    // configured font, not a fixed one — measuring 13px JetBrains Mono while the
    // terminal renders 18px Menlo yields a cols/rows count that is simply wrong.
    const probe = document.createElement("span");
    probe.style.cssText =
      "position:absolute;visibility:hidden;white-space:pre;line-height:1.2;" +
      `font-family:${currentFont().stack};font-size:${prefs.fontSize}px;`;
    probe.textContent = "M".repeat(80);
    this.host.appendChild(probe);
    const r = probe.getBoundingClientRect();
    const cw = r.width / 80 || 7.6;
    const lh = r.height || 16;
    probe.remove();
    return { cw, lh };
  }

  fitNow() {
    if (this.disposed || !this.term) return;
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    if (w < 20 || h < 20) return;

    let cols = this.term.cols || 80;
    let rows = this.term.rows || 24;

    if (this.fit) {
      try { this.fit.fit(); } catch (_) {}
      cols = this.term.cols;
      rows = this.term.rows;
    } else {
      const { cw, lh } = this.measureCharSize();
      cols = Math.max(10, Math.floor(w / cw));
      rows = Math.max(5, Math.floor(h / lh));
      try { this.term.resize(cols, rows); } catch (_) {}
    }

    if (cols !== this.lastCols || rows !== this.lastRows) {
      this.lastCols = cols;
      this.lastRows = rows;
      this.titleEl.textContent = `term ${this.id} · ${cols}×${rows}`;
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        try { this.ws.send(JSON.stringify({ t: "r", cols, rows })); } catch (_) {}
      }
    }
  }

  connect() {
    // A reconnect timer and wt.reconnect() can both land here; one socket is enough.
    if (this.ws && (this.ws.readyState === WebSocket.CONNECTING || this.ws.readyState === WebSocket.OPEN)) return;
    if (this.disposed || this._ondataAttached) {
      // Avoid attaching term.onData twice across reconnects.
    }
    const proto = location.protocol === "https:" ? "wss:" : "ws:";
    let url = `${proto}//${location.host}/ws/term?cols=${this.lastCols}&rows=${this.lastRows}`;
    // Flow control (see server.js): we acknowledge output, and on a saturated
    // link the server skips to the current screen. ?noflow on the page URL
    // turns it off, for comparing.
    if (!/[?&]noflow\b/.test(location.search)) url += "&flow=1";
    url += "&dev=" + encodeURIComponent(DEVICE_LABEL);
    this._rx = 0; this._rxAcked = 0;
    if (this.sessionId) url += `&session=${encodeURIComponent(this.sessionId)}`;
    else if (this.initialCwd) url += `&cwd=${encodeURIComponent(this.initialCwd)}`;
    this.setStatus(this.sessionId ? "reattaching…" : "connecting…");

    const ws = new WebSocket(url);
    this.ws = ws;
    this._reconnectScheduled = false;

    ws.onopen = () => {
      this.setStatus("connected");
      this._reconnectAttempts = 0;
      try { ws.send(JSON.stringify({ t: "r", cols: this.lastCols, rows: this.lastRows })); } catch (_) {}
      this._visSent = null;
      this.reportVisibility();
      this._pingSentAt = Date.now();
      try { ws.send(JSON.stringify({ t: "ping" })); } catch (_) {}
      // Keepalive: send ping every 25s so Cloudflare's idle timeout (~100s) doesn't kill us.
      if (this._keepaliveTimer) clearInterval(this._keepaliveTimer);
      this._keepaliveTimer = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          this._pingSentAt = Date.now();
          try { ws.send(JSON.stringify({ t: "ping" })); } catch (_) {}
        }
      }, 10000);
    };
    ws.onerror = () => this.setStatus("connection error", true);
    ws.onclose = (e) => {
      if (this._keepaliveTimer) { clearInterval(this._keepaliveTimer); this._keepaliveTimer = null; }
      if (this.peers && this.peers.length) { this.peers = []; scheduleTabRender(); }
      if (this.disposed) return;
      // Codes that mean "don't reconnect": 1000 (normal), 4002 (session destroyed by us),
      // 1008 (auth) — auth means session expired, send to login.
      if (e.code === 1008) {
        this.setStatus("session expired — opening the login…", true);
        checkAuthAndRecover(true);
        return;
      }
      if (e.code === 4003) {
        this.setStatus(`blocked: the server does not recognise ${location.host} as its own address — open it by IP or by its public hostname`, true);
        try { this.term && this.term.write(`\r\n\x1b[31m[origin ${location.origin} rejected by the server]\x1b[0m\r\n`); } catch (_) {}
        return;
      }
      if (e.code === 4002) {
        this.setStatus("session terminated", true);
        return;
      }
      if (e.code === 4001) {
        this.setStatus("opened on another device — refresh to take over", true);
        try { this.term && this.term.write("\r\n\x1b[33m[opened on another device]\x1b[0m\r\n"); } catch (_) {}
        return;
      }
      this.setStatus(`disconnected (${e.code}) — reconnecting…`, true);
      // A lost login looks exactly like a network drop from here: Cloudflare
      // answers the WebSocket upgrade with a redirect to its login page, and
      // the pane would retry forever. Check, and go to the login if so.
      if ((this._reconnectAttempts || 0) >= 1) checkAuthAndRecover();
      this.scheduleReconnect();
    };
    ws.onmessage = (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (m.t === "session") {
        const wasRestoring = !!this.sessionId;
        this.sessionId = m.id;
        this.titleEl.textContent = `term ${this.id} · ${this.lastCols}×${this.lastRows} · ${m.id.slice(0, 6)}`;
        if (wasRestoring && m.fresh) {
          // The PTY behind this pane is gone (server restart, session expiry)
          // but xterm.js still carries whatever modes the last app switched
          // on. Claude Code enables any-motion mouse tracking (DECSET 1003), so
          // without this the fresh zsh gets an ESC[<35;x;yM report for every
          // hover and echoes it as "<35;12;40M" garbage. Nothing in the new
          // shell will ever turn those modes off — it never turned them on.
          this.resetTerminalModes();
          try { this.term.write(`\r\n\x1b[33m[previous session expired — fresh shell]\x1b[0m\r\n`); } catch (_) {}
        }
        saveWorkspace();
      } else if (m.t === "snap" && this.term) {
        // The server's exact copy of the screen (scrollback, colours,
        // alternate screen, modes). Replace whatever this pane shows with it;
        // an empty one means a brand-new shell, so leave the pane alone.
        if (m.d) {
          try { this.term.reset(); } catch (_) {}
          this.trackMouseGrab(m.d);
          this.term.write(m.d);
        }
      } else if (m.t === "resync" && this.term) {
        // The link could not keep up and the server skipped ahead: replace the
        // stale screen with the current one. The lines that scrolled past
        // meanwhile come first and land in the scrollback; the stale screen
        // itself is erased without being pushed there.
        this.countRx(ws, m.d);
        this.clearPrediction();
        const altNow = this.term.buffer.active.type === "alternate";
        const reset = (altNow ? "\x1b[?1049l" : "") +
          "\x1b[!p\x1b[?1000l\x1b[?1002l\x1b[?1003l\x1b[?1006l\x1b[?1004l\x1b[?2004l\x1b[?2026l\x1b[H\x1b[2J";
        this.trackMouseGrab(m.d);
        this.term.write(reset + (m.d || ""));
        this.flashStatus(m.skipped ? `Slow connection · skipped ${m.skipped} lines` : "Slow connection · screen caught up");
      } else if (m.t === "d" && this.term) {
        this.countRx(ws, m.d);
        if (!this.unseen && !this.isOnScreen()) { this.unseen = true; scheduleTabRender(); }
        if (this.pred) { const d = m.d; this.term.write(d, () => this.reconcilePrediction(d)); this.trackMouseGrab(m.d); return; }
        this.trackMouseGrab(m.d);
        this.term.write(m.d);
      } else if (m.t === "exit" && this.term) {
        try { this.term.write(`\r\n\x1b[33m[exited code=${m.exitCode ?? "?"}]\x1b[0m\r\n`); } catch (_) {}
        this.setStatus(`exited (code=${m.exitCode ?? "?"})`);
        closeExitedPane(this);
      } else if (m.t === "peers") {
        // The other devices that have this same shell open right now.
        this.peers = Array.isArray(m.others) ? m.others.filter((x) => typeof x === "string").slice(0, 8) : [];
        this.sizeOwner = m.owner !== false;
        scheduleTabRender();
      } else if (m.t === "pong") {
        this._pongAt = Date.now();
        if (this._pingSentAt) {
          this.rtt = this._pongAt - this._pingSentAt;
          this._pingSentAt = 0;
          LAST_RTT = this.rtt;
        }
      }
    };

    if (!this._ondataAttached) {
      this.term.onData((d) => this.sendInput(d));
      try { this.term.onBell(() => nativePost({ type: "bell" })); } catch (_) {}
      this._ondataAttached = true;
    }
  }

  // Mouse drags inside apps that re-send their mouse modes mid-drag.
  //
  // Claude Code (tui: fullscreen) answers every button press by sending
  // ESC[?1000h ESC[?1002h ESC[?1003h again. xterm 5.5 applies them one by one,
  // so for an instant the protocol is plain 1000 (press/release, no drag), and
  // its protocol-change handler then REMOVES the document "mousemove" listener
  // that forwards drag motion. Switching on to 1002/1003 just after only stores
  // the handler again; it is attached on the next mousedown. Result: the app
  // gets the press and the release but no motion in between, so its selection
  // never grows and there is nothing to copy.
  //
  // Forward the drag ourselves while a press belongs to the app. Same xterm
  // services as its own handler; an event xterm also reports is a duplicate of
  // the last one for the same cell, which coreMouseService drops, so nothing is
  // ever sent twice.
  installDragRepair() {
    const core = this.term && this.term._core;
    const cms = core && core.coreMouseService;
    const ms = core && core._mouseService;
    const sel = core && core._selectionService;
    if (!cms || !ms || typeof cms.triggerMouseEvent !== "function" ||
        typeof ms.getMouseReportCoords !== "function") return;
    const onMove = (ev) => {
      if (!(ev.buttons & 7)) { stop(); return; }
      if (!cms.areMouseEventsActive || !core.screenElement) return;
      const pos = ms.getMouseReportCoords(ev, core.screenElement);
      if (!pos) return;
      // xterm's own mapping of e.buttons (left, then middle, then right).
      const button = ev.buttons & 1 ? 0 : ev.buttons & 4 ? 1 : 2;
      cms.triggerMouseEvent({
        col: pos.col, row: pos.row, x: pos.x, y: pos.y, button, action: 32 /* MOVE */,
        ctrl: ev.ctrlKey, alt: ev.altKey, shift: ev.shiftKey,
      });
    };
    const stop = () => {
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("mouseup", stop, true);
    };
    this.host.addEventListener("mousedown", (ev) => {
      stop();
      if (!cms.areMouseEventsActive) return;
      // Option+drag (Shift elsewhere) is xterm's own text selection: leave it.
      try { if (sel && sel.shouldForceSelection(ev)) return; } catch (_) {}
      document.addEventListener("mousemove", onMove, true);
      document.addEventListener("mouseup", stop, true);
    }, true);
  }

  // Trackpad / wheel scrolling inside an app that reads the mouse (Claude
  // Code, vim, htop).
  //
  // xterm 6 throttles exactly this case: it scales a trackpad's pixel deltas
  // by 0.3 ("isLikelyTrackpad") and then sends ONE wheel report per event,
  // however far the fingers moved. On a Mac trackpad that is a crawl — the
  // network is not involved. So when mouse tracking is on we turn the pixels
  // into reports ourselves: one report per row of travel, as the finger
  // scrolling below does. Plain scrollback (tracking off) stays xterm's own.
  installWheelScroll() {
    let carry = 0;
    this.term.attachCustomWheelEventHandler((ev) => {
      const t = this.term;
      if (!t || !t.modes || t.modes.mouseTrackingMode === "none" || ev.shiftKey || !ev.deltaY) {
        carry = 0;
        return true;
      }
      const rect = this.host.getBoundingClientRect();
      const cellH = rect.height / (t.rows || 24);
      const cellW = rect.width / (t.cols || 80);
      if (!(cellH > 0) || !(cellW > 0)) return true;
      let dy = ev.deltaY;
      if (ev.deltaMode === 1) dy *= cellH;              // lines
      else if (ev.deltaMode === 2) dy *= rect.height;   // pages
      if (carry && Math.sign(dy) !== Math.sign(carry)) carry = 0;   // reversed: start over
      carry += dy;
      const notches = Math.trunc(carry / cellH);
      if (notches) {
        carry -= notches * cellH;
        const col = Math.max(1, Math.min(t.cols, Math.ceil((ev.clientX - rect.left) / cellW)));
        const row = Math.max(1, Math.min(t.rows, Math.ceil((ev.clientY - rect.top) / cellH)));
        if (Number.isFinite(col) && Number.isFinite(row)) {
          const button = notches > 0 ? 65 : 64;   // SGR: 65 = wheel down, 64 = wheel up
          let seq = "";
          for (let i = 0; i < Math.min(Math.abs(notches), 10); i++) seq += `\x1b[<${button};${col};${row}M`;
          this.sendInput(seq);
        }
      }
      ev.preventDefault();
      return false;
    });
  }

  // Finger scrolling inside a full-screen app (Claude Code, vim, htop, less).
  //
  // Those apps turn on mouse tracking, and xterm then DISABLES its own touch
  // handling on purpose:
  //
  //     addDisposableDomListener(el, "touchmove", e => {
  //       if (!this.coreMouseService.areMouseEventsActive) ...
  //     })
  //
  // It assumes the browser will synthesise mouse events for the app to read.
  // iOS synthesises a click after a tap, but nothing at all during a drag — so
  // the gesture goes nowhere and the app never scrolls, while outside such apps
  // (plain shell, mouse tracking off) the native viewport scroll works fine.
  // That asymmetry is exactly what you see on the phone.
  //
  // So: translate the drag into wheel reports ourselves, with coordinates WE
  // compute. That fixes scrolling and sidesteps xterm's coordinate path, which
  // is the one that yields NaN when handed a touch event.
  //
  // SGR encoding (button 64 = wheel up, 65 = wheel down). Anything enabling
  // mouse tracking today also enables SGR (1006) — X10 cannot express a column
  // past 223, so it is effectively extinct for this purpose.
  installTouchScroll() {
    // xterm 6 dropped its own touch handling (5.x scrolled a native overflow
    // div, so iOS gave momentum for free). Now every finger drag is ours:
    //   * mouse tracking off (plain shell): scroll the scrollback;
    //   * mouse tracking on (Claude Code, vim, htop): send wheel reports.
    // Both share one pixel accumulator and the same momentum after lift-off.
    let lastY = null, lastX = 0, carry = 0;
    let samples = [];          // recent {y, t} for the release velocity
    let fling = 0;             // rAF id of the momentum loop

    const stopFling = () => { if (fling) { cancelAnimationFrame(fling); fling = 0; } };

    // Scroll by a pixel delta (positive = towards newer output).
    const scrollPx = (dy, x, y) => {
      if (!this.term || !this.term.modes) return;
      const rect = this.host.getBoundingClientRect();
      const cellH = rect.height / (this.term.rows || 24);
      const cellW = rect.width / (this.term.cols || 80);
      if (!(cellH > 0) || !(cellW > 0)) return;
      carry += dy;
      const notches = Math.trunc(carry / cellH);
      if (!notches) return;
      carry -= notches * cellH;
      if (this.term.modes.mouseTrackingMode === "none") {
        this.term.scrollLines(notches);
        return;
      }
      const col = Math.max(1, Math.min(this.term.cols, Math.ceil((x - rect.left) / cellW)));
      const row = Math.max(1, Math.min(this.term.rows, Math.ceil((y - rect.top) / cellH)));
      // Never encode a report unless every number is finite.
      if (!Number.isFinite(col) || !Number.isFinite(row)) return;
      const button = notches > 0 ? 65 : 64;   // 65 = wheel down, 64 = wheel up
      let seq = "";
      for (let i = 0; i < Math.min(Math.abs(notches), 10); i++) seq += `\x1b[<${button};${col};${row}M`;
      this.sendInput(seq);
    };

    this.host.addEventListener("touchstart", (e) => {
      stopFling();
      const t = e.touches && e.touches[0];
      lastY = t && e.touches.length === 1 ? t.clientY : null;
      lastX = t ? t.clientX : 0;
      carry = 0;
      samples = lastY == null ? [] : [{ y: lastY, t: performance.now() }];
    }, { passive: true });

    this.host.addEventListener("touchmove", (e) => {
      const t = e.touches && e.touches[0];
      if (!t || lastY == null || e.touches.length !== 1) return;
      e.preventDefault();   // the page must not pan while we scroll
      const dy = lastY - t.clientY;
      lastY = t.clientY; lastX = t.clientX;
      const now = performance.now();
      samples.push({ y: t.clientY, t: now });
      while (samples.length > 2 && now - samples[0].t > 100) samples.shift();
      scrollPx(dy, t.clientX, t.clientY);
    }, { passive: false });

    this.host.addEventListener("touchend", () => {
      if (lastY == null || samples.length < 2) { lastY = null; return; }
      const a = samples[0], b = samples[samples.length - 1];
      const dt = b.t - a.t;
      let v = dt > 0 && performance.now() - b.t < 80 ? (a.y - b.y) / dt : 0;   // px/ms
      const y = lastY, x = lastX;
      lastY = null;
      if (Math.abs(v) < 0.25) return;
      v = Math.max(-6, Math.min(6, v));
      let prev = performance.now();
      const step = (now) => {
        const dtf = Math.min(50, now - prev); prev = now;
        scrollPx(v * dtf, x, y);
        v *= Math.pow(0.95, dtf / 16);   // roughly iOS' deceleration
        fling = Math.abs(v) > 0.03 ? requestAnimationFrame(step) : 0;
      };
      fling = requestAnimationFrame(step);
    }, { passive: true });
    this.host.addEventListener("touchcancel", () => { lastY = null; }, { passive: true });
  }

  // Everything a phone keyboard does to be helpful is wrong for a shell.
  //
  // xterm sets autocorrect, autocapitalize and spellcheck on its hidden
  // textarea, but NOT autocomplete — so iOS still treats it as an ordinary text
  // field and offers the AutoFill accessory bar (the "password-ish" strip with
  // the key and the checkmark). The data-*ignore attributes are the opt-outs
  // 1Password, LastPass and Bitwarden look for, which otherwise inject their own
  // badge into the field.
  //
  // Re-applied here rather than patched into xterm so an upgrade cannot quietly
  // drop them.
  hardenInputElement() {
    const ta = this.host.querySelector(".xterm-helper-textarea");
    if (!ta) return;
    ta.setAttribute("autocomplete", "off");
    ta.setAttribute("autocorrect", "off");
    ta.setAttribute("autocapitalize", "none");
    ta.setAttribute("spellcheck", "false");
    ta.setAttribute("data-1p-ignore", "true");
    ta.setAttribute("data-lpignore", "true");
    ta.setAttribute("data-bwignore", "true");
    ta.setAttribute("data-form-type", "other");
    // Otherwise iOS labels the return key "Go", which suggests submitting a form
    // that does not exist.
    ta.setAttribute("enterkeyhint", "enter");
  }

  // Straight to the PTY, bypassing xterm's keyboard layer. The key bar needs
  // this: it already knows the exact bytes to send, and routing them back
  // through a synthetic KeyboardEvent would just be a slower way to guess.
  sendInput(d) {
    if (!d) return;
    if (isBrokenMouseReport(d)) return;
    // Typing here is the answer to whatever it was waiting for.
    if (this.attention) { this.attention = null; scheduleTabRender(); }
    this.predict(d);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try { this.ws.send(JSON.stringify({ t: "i", d })); } catch (_) {}
    }
  }

  // Called when the app returns to the foreground. iOS kills sockets while the
  // app is suspended but can leave them looking OPEN, so probe with a ping and
  // drop the socket if no pong comes back quickly; a closed one reconnects now
  // instead of waiting out the backoff.
  reconnectNow() {
    if (this.disposed) return;
    this._reconnectAttempts = 0;
    const ws = this.ws;
    if (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) {
      this._reconnectScheduled = false;
      this.connect();
      return;
    }
    if (ws.readyState !== WebSocket.OPEN) return;
    const sent = Date.now();
    this._pingSentAt = sent;
    try { ws.send(JSON.stringify({ t: "ping" })); } catch (_) {}
    setTimeout(() => {
      if (this.ws === ws && ws.readyState === WebSocket.OPEN && !(this._pongAt >= sent)) {
        try { ws.close(); } catch (_) {}
      }
    }, 1500);
  }

  scheduleReconnect() {
    if (this._reconnectScheduled || this.disposed) return;
    this._reconnectScheduled = true;
    const attempt = (this._reconnectAttempts || 0) + 1;
    this._reconnectAttempts = attempt;
    // Exponential backoff capped at 8s.
    const delay = Math.min(8000, 500 * Math.pow(1.6, attempt - 1));
    setTimeout(() => {
      if (this.disposed) return;
      this.connect();
    }, delay);
  }

  refreshAfterDomMove() {
    // Called after this pane's DOM has been moved during a split/close.
    // Force a reflow + re-fit + re-render.
    if (this.disposed || !this.term) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      this.fitNow();
      // WebGL panes share one glyph atlas. While this pane was out of the DOM
      // (another tab active) the others kept drawing into it, and on return
      // this pane read stale slots: top's "%CPU" came back as "dlVLb". Rebuild
      // the atlas before the redraw.
      try { this.term.clearTextureAtlas && this.term.clearTextureAtlas(); } catch (_) {}
      try { this.term.refresh && this.term.refresh(0, this.term.rows - 1); } catch (_) {}
      // Only the active pane: focusing every pane of a split left the cursor
      // in whichever one happened to be last.
      if (this === activePane) { try { this.term.focus && this.term.focus(); } catch (_) {} }
    }));
  }

  dispose() {
    this.disposed = true;
    if (this._keepaliveTimer) { clearInterval(this._keepaliveTimer); this._keepaliveTimer = null; }
    // Tell the server to permanently kill this PTY (vs. just detaching the WS).
    try {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ t: "kill" }));
      }
    } catch (_) {}
    try { this.ro && this.ro.disconnect(); } catch (_) {}
    try { this.ws && this.ws.close(); } catch (_) {}
    try { this.term && this.term.dispose && this.term.dispose(); } catch (_) {}
  }
}

// ---------------------------------------------------------------------------
// Split (binary tree node)
// ---------------------------------------------------------------------------
class Split {
  constructor(direction, a, b) {
    this.direction = direction;
    this.a = a;
    this.b = b;
    a.parent = this;
    b.parent = this;
    this.parent = null;
    this.aFraction = 0.5;

    this.el = document.createElement("div");
    this.el.className = `split ${direction}`;

    this.aWrap = document.createElement("div");
    this.aWrap.className = "child";
    this.bWrap = document.createElement("div");
    this.bWrap.className = "child";

    this.gutter = document.createElement("div");
    this.gutter.className = "gutter";

    this.el.appendChild(this.aWrap);
    this.el.appendChild(this.gutter);
    this.el.appendChild(this.bWrap);

    this.applyFraction();
    this.installGutter();
  }

  applyFraction() {
    this.aWrap.style.flex = `${this.aFraction} 1 0`;
    this.bWrap.style.flex = `${1 - this.aFraction} 1 0`;
  }

  installGutter() {
    const g = this.gutter;
    g.addEventListener("mousedown", (e) => {
      e.preventDefault();
      g.classList.add("active");
      const isRow = this.direction === "row";
      const rect = this.el.getBoundingClientRect();
      const total = isRow ? rect.width : rect.height;
      const start = isRow ? rect.left : rect.top;
      const onMove = (ev) => {
        const pos = (isRow ? ev.clientX : ev.clientY) - start;
        let f = pos / total;
        f = Math.max(0.1, Math.min(0.9, f));
        this.aFraction = f;
        this.applyFraction();
      };
      const onUp = () => {
        g.classList.remove("active");
        document.removeEventListener("mousemove", onMove, true);
        document.removeEventListener("mouseup", onUp, true);
        forEachPane(getLayoutRoot(), (p) => p.fitDebounced());
        saveWorkspace();
      };
      document.addEventListener("mousemove", onMove, true);
      document.addEventListener("mouseup", onUp, true);
    });
  }

  // Replaces a wrap's CONTENT (not the wrap itself) with a node's element.
  putA(node) { this.aWrap.replaceChildren(node.el); node.parent = this; }
  putB(node) { this.bWrap.replaceChildren(node.el); node.parent = this; }

  replaceChild(oldChild, newChild) {
    if (oldChild === this.a) { this.a = newChild; this.putA(newChild); }
    else if (oldChild === this.b) { this.b = newChild; this.putB(newChild); }
  }

  otherChild(child) { return child === this.a ? this.b : this.a; }
}

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------
function setActive(pane) {
  if (activePane === pane) return;
  if (activePane && activePane.el) activePane.el.classList.remove("active");
  activePane = pane;
  if (pane && pane.el) pane.el.classList.add("active");
  const t = currentTab();
  if (t && pane) t.lastActivePaneId = pane.id;
}

function rootEl() { return document.getElementById("root"); }

function splitPane(pane, direction) {
  // CRITICAL: capture the original parent BEFORE constructing the new Split
  // (the constructor reparents `pane` to the new split, so reading
  // pane.parent afterwards would point at the wrong node).
  const originalParent = pane.parent;
  const wasRoot = pane === getLayoutRoot();

  const newPane = new Pane();
  const split = new Split(direction, pane, newPane);

  split.putA(pane);
  split.putB(newPane);

  if (wasRoot || originalParent === null) {
    setLayoutRoot(split);
    split.parent = null;
    rootEl().replaceChildren(split.el);
  } else {
    originalParent.replaceChild(pane, split);
    split.parent = originalParent;
  }

  newPane.start();
  pane.refreshAfterDomMove();
  setActive(newPane);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    forEachPane(getLayoutRoot(), (p) => p.fitNow());
  }));
  saveWorkspace();
}

// Two-step close for the ✕ buttons: they sit right next to things you tap all
// the time (tabs, the pane bar), and closing kills the shell for good. The
// first tap arms the button ("¿Cerrar?") for a few seconds; only a second tap
// on the same button closes. Returns true when the caller should close now.
const CLOSE_ARM_MS = 3000;
function confirmCloseTap(button) {
  if (button._armed) {
    clearTimeout(button._armTimer);
    button._armed = false;
    return true;
  }
  button._armed = true;
  button._origHtml = button.innerHTML;
  button.textContent = "Close?";
  button.classList.add("armed");
  button._armTimer = setTimeout(() => {
    button._armed = false;
    button.innerHTML = button._origHtml;
    button.classList.remove("armed");
  }, CLOSE_ARM_MS);
  return false;
}

function closePane(pane) {
  const parent = pane.parent;
  const grand = parent && parent.parent;
  pane.dispose();

  if (parent === null || pane === getLayoutRoot()) {
    const fresh = new Pane();
    setLayoutRoot(fresh);
    rootEl().replaceChildren(fresh.el);
    fresh.start();
    setActive(fresh);
    saveWorkspace();
    return;
  }

  const sibling = parent.otherChild(pane);

  if (grand === null) {
    setLayoutRoot(sibling);
    sibling.parent = null;
    rootEl().replaceChildren(sibling.el);
  } else {
    grand.replaceChild(parent, sibling);
    sibling.parent = grand;
  }

  forEachPane(sibling, (p) => p.refreshAfterDomMove());
  setActive(firstLeaf(sibling));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    forEachPane(getLayoutRoot(), (p) => p.fitNow());
  }));
  saveWorkspace();
}

// The shell behind a pane exited (`exit`, Ctrl+D): close it like a native
// terminal does. Its tab goes too when it was the tab's only pane — except the
// last tab, where closePane() swaps in a fresh shell instead.
function closeExitedPane(pane) {
  if (pane.disposed || pane._exitClosing) return;
  pane._exitClosing = true;
  const tab = tabs.find((t) => { let hit = false; forEachPane(t.layoutRoot, (p) => { if (p === pane) hit = true; }); return hit; });
  if (!tab) return;
  if (tab.layoutRoot === pane && tabs.length > 1) {
    closeTab(tab.id);
  } else if (tab.id === activeTabId) {
    closePane(pane);
  } else {
    // A split in a background tab: closePane() rearranges the visible layout,
    // so leave the "[exited]" note and let it be closed by hand.
    pane._exitClosing = false;
  }
}

function firstLeaf(node) {
  let cur = node;
  while (cur instanceof Split) cur = cur.a;
  return cur;
}
function forEachPane(node, fn) {
  if (!node) return;
  if (node instanceof Pane) fn(node);
  else if (node instanceof Split) { forEachPane(node.a, fn); forEachPane(node.b, fn); }
}

// ---------------------------------------------------------------------------
// Workspace persistence — workspace id lives in the URL (?w=<id>) and the
// state is mirrored to the server so any device with the same URL can
// reattach. localStorage is used as a fast cache + fallback if the server
// hasn't responded yet.
// ---------------------------------------------------------------------------
const WORKSPACE_KEY = "wt.workspace.v1";
let WORKSPACE_ID = null;

function generateId() {
  const a = new Uint8Array(8);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
}

function ensureWorkspaceId() {
  const url = new URL(location.href);
  let id = url.searchParams.get("w");
  if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
    id = generateId();
    url.searchParams.set("w", id);
    history.replaceState(null, "", url.pathname + "?" + url.searchParams.toString() + url.hash);
  }
  WORKSPACE_ID = id;
  return id;
}

function serializeLayout(node) {
  if (!node) return null;
  if (node instanceof Pane) return { type: "pane", sessionId: node.sessionId || null };
  if (node instanceof Split) {
    return {
      type: "split",
      direction: node.direction,
      fraction: node.aFraction,
      a: serializeLayout(node.a),
      b: serializeLayout(node.b),
    };
  }
  return null;
}

function workspaceData() {
  return {
    nextTabId, activeTabId, nextGroupId,
    tabs: tabs.map((t) => ({
      id: t.id, name: t.name, custom: t.custom, groupId: t.groupId,
      layout: serializeLayout(t.layoutRoot),
    })),
    groups: groups.map((g) => ({ id: g.id, name: g.name, color: g.color, collapsed: !!g.collapsed })),
  };
}

let _saveTimer = 0;
function saveWorkspace() {
  if (_saveTimer) clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => {
    _saveTimer = 0;
    const data = workspaceData();
    try {
      localStorage.setItem(WORKSPACE_KEY + ":" + WORKSPACE_ID, JSON.stringify(data));
    } catch (_) {}
    if (!WORKSPACE_ID) return;
    fetch("/api/workspace/" + encodeURIComponent(WORKSPACE_ID), {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
      keepalive: true,
    }).catch(() => {});
  }, 250);
}

async function fetchWorkspaceFromServer() {
  if (!WORKSPACE_ID) return null;
  try {
    const r = await fetch("/api/workspace/" + encodeURIComponent(WORKSPACE_ID), {
      credentials: "include",
    });
    if (r.status === 200) return await r.json();
  } catch (_) {}
  return null;
}

function loadWorkspaceFromCache() {
  try {
    const v = localStorage.getItem(WORKSPACE_KEY + ":" + WORKSPACE_ID);
    if (v) return JSON.parse(v);
    // legacy single-workspace cache
    const legacy = localStorage.getItem(WORKSPACE_KEY);
    if (legacy) return JSON.parse(legacy);
  } catch (_) {}
  return null;
}

function deserializeLayout(json) {
  if (!json || typeof json !== "object") return null;
  if (json.type === "pane") return new Pane(json.sessionId || null);
  if (json.type === "split") {
    const a = deserializeLayout(json.a);
    const b = deserializeLayout(json.b);
    if (!a || !b) return a || b || null;
    const s = new Split(json.direction === "col" ? "col" : "row", a, b);
    if (typeof json.fraction === "number") {
      s.aFraction = Math.max(0.1, Math.min(0.9, json.fraction));
      s.applyFraction();
    }
    s.putA(a);
    s.putB(b);
    return s;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------
function createTab(opts) {
  opts = opts || {};
  const id = opts.id || nextTabId++;
  if (id >= nextTabId) nextTabId = id + 1;
  const name = opts.name || `Terminal ${id}`;
  const layoutRoot = opts.layoutRoot || new Pane();
  const tab = new Tab(id, name, layoutRoot, opts.custom);
  tabs.push(tab);
  return tab;
}

function activateTab(tabId) {
  const tab = tabs.find((t) => t.id === tabId);
  if (!tab) return;
  if (activeTabId === tabId && rootEl().firstChild) return; // already active
  const tabGroup = groupOf(tab);
  if (tabGroup && tabGroup.collapsed) tabGroup.collapsed = false;

  // Detach current tab DOM (but keep panes alive in memory).
  const cur = currentTab();
  if (cur && cur.layoutRoot && cur.layoutRoot.el && cur.layoutRoot.el.parentNode === rootEl()) {
    rootEl().removeChild(cur.layoutRoot.el);
  }

  activeTabId = tab.id;
  rootEl().appendChild(tab.layoutRoot.el);
  forEachPane(tab.layoutRoot, (p) => { p.unseen = false; p.failedUnseen = false; });

  // Start any panes that haven't been started yet (fresh / restored tabs).
  forEachPane(tab.layoutRoot, (p) => { if (!p.term) p.start(); });

  // Restore previous active pane in this tab (or fall back to first leaf).
  let next = null;
  if (tab.lastActivePaneId != null) {
    forEachPane(tab.layoutRoot, (p) => { if (p.id === tab.lastActivePaneId) next = p; });
  }
  if (!next) next = firstLeaf(tab.layoutRoot);
  setActive(next);
  // Focus NOW, inside the tap/click that switched tabs. iOS Safari ignores
  // focus() from a later rAF (no user gesture), so the cursor never landed and
  // you had to tap the terminal again before typing.
  try { next && next.term && next.term.focus(); } catch (_) {}

  // After re-attaching, fit + redraw.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    forEachPane(tab.layoutRoot, (p) => p.refreshAfterDomMove());
  }));

  renderTabBar();
  saveWorkspace();
  reportAllVisibility();
}

function closeTab(tabId) {
  const idx = tabs.findIndex((t) => t.id === tabId);
  if (idx === -1) return;                     // unknown / already gone
  if (tabs.length <= 1) return;               // never kill the last tab
  const tab = tabs[idx];
  if (tab._closing) return;                   // guard against double-fire
  tab._closing = true;

  // Kill server-side PTYs and free xterm instances.
  forEachPane(tab.layoutRoot, (p) => p.dispose());
  // If this tab's DOM is currently mounted, detach it explicitly. Otherwise
  // a stale layoutRoot.el can linger and look like a new tab appeared.
  const el = tab.layoutRoot && tab.layoutRoot.el;
  if (el && el.parentNode) el.parentNode.removeChild(el);

  // Remove from the array.
  tabs.splice(idx, 1);
  const wasActive = activeTabId === tabId;

  if (wasActive) {
    // Prefer the tab that was to the RIGHT of the closed one. If we closed
    // the rightmost, fall back to the new rightmost.
    const nextIdx = Math.min(idx, tabs.length - 1);
    activeTabId = null;                        // bypass activateTab's "already active" guard
    activateTab(tabs[nextIdx].id);             // internally calls renderTabBar + saveWorkspace
  } else {
    renderTabBar();
    saveWorkspace();
  }
}

function renameTab(tabId, name) {
  const t = tabs.find((x) => x.id === tabId);
  if (!t) return;
  if (name) { t.name = name; t.custom = true; }
  else { t.name = `Terminal ${t.id}`; t.custom = false; }   // empty: automatic name again
  renderTabBar();
  saveWorkspace();
}

// The bar keeps one element per tab and per group chip and only patches what
// changed. Rebuilding it on every update (a background tab's progress, its
// running dot, its title) swapped the element under the pointer between press
// and release, and the browser then fires no click: switching tabs took two
// clicks whenever another tab was busy. Stable nodes also keep a drag going
// and the close button's armed "Close?" state through updates.
const _tabEls = new Map();    // tab id -> .tab element
const _chipEls = new Map();   // group id -> .tab-group-chip element
const TAB_PART_ORDER = ["tab-dot", "tab-name", "tab-progress", "tab-peers", "tab-close"];

// Devices other than this one that have any of the tab's shells open.
function tabPeers(t) {
  const set = new Set();
  forEachPane(t.layoutRoot, (p) => { for (const d of p.peers || []) set.add(d); });
  return [...set];
}
const TRANSIENT_CLASSES = ["dragging", "drop-before", "drop-after", "drop-into"];

function setClass(el, base) {
  const keep = TRANSIENT_CLASSES.filter((c) => el.classList.contains(c));
  const next = keep.length ? base + " " + keep.join(" ") : base;
  if (el.className !== next) el.className = next;
}
function setText(el, text) { if (el.textContent !== text) el.textContent = text; }
function setTitle(el, title) {
  if (title) { if (el.title !== title) el.title = title; }
  else if (el.hasAttribute("title")) el.removeAttribute("title");
}
function setVar(el, name, value) {
  if (value == null) { if (el.style.getPropertyValue(name)) el.style.removeProperty(name); }
  else if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
}

// The child of `el` that carries class `cls`, created in its place in
// TAB_PART_ORDER when missing; removed (null) when `present` is false.
function tabPart(el, cls, tag, present) {
  let c = null;
  for (const ch of el.children) if (ch.classList.contains(cls)) { c = ch; break; }
  if (!present) { if (c) c.remove(); return null; }
  if (!c) {
    c = document.createElement(tag);
    c.className = cls;
    let ref = null;
    for (const o of TAB_PART_ORDER.slice(TAB_PART_ORDER.indexOf(cls) + 1)) {
      for (const ch of el.children) if (ch.classList.contains(o)) { ref = ch; break; }
      if (ref) break;
    }
    el.insertBefore(c, ref);
  }
  return c;
}

function renderChip(g) {
  let chip = _chipEls.get(g.id);
  if (!chip) {
    chip = document.createElement("div");
    chip.dataset.groupId = String(g.id);
    chip.draggable = true;
    const label = document.createElement("span");
    label.className = "tab-group-name";
    chip.appendChild(label);
    _chipEls.set(g.id, chip);
  }
  const members = groupTabs(g);
  setClass(chip, "tab-group-chip" + (g.collapsed ? " collapsed" : "") + (g.name ? "" : " unnamed"));
  setVar(chip, "--g", groupHex(g));
  setTitle(chip, `${groupLabel(g)} · ${members.length} tab${members.length === 1 ? "" : "s"} — click to ${g.collapsed ? "expand" : "collapse"}, right-click for options`);
  setText(chip.firstChild, g.name);
  let count = chip.querySelector(".tab-group-count");
  if (g.collapsed) {
    if (!count) { count = document.createElement("span"); count.className = "tab-group-count"; chip.appendChild(count); }
    setText(count, String(members.length));
  } else if (count) count.remove();
  return chip;
}

function renderTab(t, i, g, showClose) {
  let el = _tabEls.get(t.id);
  if (!el) {
    el = document.createElement("div");
    el.dataset.tabId = String(t.id);
    el.draggable = true;
    _tabEls.set(t.id, el);
  }
  let cls = "tab" + (t.id === activeTabId ? " active" : "");
  if (g) {
    cls += " in-group";
    const nextT = tabs[i + 1];
    if (!nextT || nextT.groupId !== g.id) cls += " group-end";
  }
  setClass(el, cls);
  setVar(el, "--g", g ? groupHex(g) : null);

  const st = tabStatus(t);
  const dot = tabPart(el, "tab-dot", "span", !!st);
  if (dot) {
    if (dot.className !== "tab-dot " + st) dot.className = "tab-dot " + st;
    setTitle(dot, { attention: "Waiting for you", running: "Running", failed: "Last command failed", unseen: "New output" }[st]);
  }
  const name = tabPart(el, "tab-name", "span", true);
  const label = tabDisplayName(t);
  setText(name, label);
  setTitle(name, !t.custom && label !== t.name ? "Automatic name · double-click to rename" : "");

  let prog = null;
  forEachPane(t.layoutRoot, (p) => { if (p.progress && !prog) prog = p.progress; });
  const pr = tabPart(el, "tab-progress", "span", !!prog);
  if (pr) {
    const pc = "tab-progress" + (prog.state === 2 ? " error" : "");
    if (pr.className !== pc) pr.className = pc;
    setText(pr, prog.state === 2 ? "✕" : prog.state === 3 ? "…" : prog.pct + "%");
  }

  const peers = tabPeers(t);
  const pe = tabPart(el, "tab-peers", "span", peers.length > 0);
  if (pe) {
    const key = peers.join(",");
    if (pe.dataset.k !== key) { pe.dataset.k = key; pe.innerHTML = icon("devices", 12); }
    setTitle(pe, "Also open on " + peers.join(", "));
  }

  const close = tabPart(el, "tab-close", "button", showClose);
  if (close && !close.dataset.action) {
    close.title = "Close tab (tap twice)";
    close.innerHTML = icon("x", 12);
    close.dataset.action = "close";
    // Don't let the close button start a tab-drag.
    close.draggable = false;
  }
  return el;
}

function renderTabBar() {
  const list = document.getElementById("tabs-list");
  if (!list) return;
  normalizeGroups();
  const showClose = tabs.length > 1;
  const want = [];
  let prevGroup = null;
  tabs.forEach((t, i) => {
    const g = groupOf(t);
    if (g && g !== prevGroup) want.push(renderChip(g));
    prevGroup = g;
    if (tabIsShown(t)) want.push(renderTab(t, i, g, showClose));
  });
  // Forget tabs and groups that are gone.
  for (const id of _tabEls.keys()) if (!tabs.some((t) => t.id === id)) _tabEls.delete(id);
  for (const id of _chipEls.keys()) if (!groups.some((g) => g.id === id)) _chipEls.delete(id);
  // Touch the list only when its children differ, so the element under the
  // pointer stays put while it is pressed.
  const cur = list.children;
  let same = cur.length === want.length;
  for (let k = 0; same && k < want.length; k++) same = cur[k] === want[k];
  if (!same) list.replaceChildren(...want);
  updateTabSwitch();
  reportTabsToNative();
}

// ---------------------------------------------------------------------------
// Phone tab switcher
// ---------------------------------------------------------------------------
// On a phone the tab strip is a row of slivers: hard to read, and the close
// buttons sit right under the thumb. Under 600px wide the CSS hides the strip
// and shows one button with the current tab's name and the count; tapping it
// opens a list (like "Open existing session") and a horizontal swipe on it
// steps to the previous / next tab.
function updateTabSwitch() {
  const btn = document.getElementById("tab-switch");
  if (!btn) return;
  const t = currentTab();
  const idx = t ? tabs.indexOf(t) : -1;
  const nameEl = btn.querySelector(".tab-switch-name");
  const countEl = btn.querySelector(".tab-switch-count");
  const others = tabs.filter((x) => x.id !== activeTabId).map(tabStatus);
  const st = others.includes("attention") ? " has-attention" : others.some(Boolean) ? " has-news" : "";
  if (btn.className !== "tab-switch" + st) btn.className = "tab-switch" + st;
  if (nameEl) nameEl.textContent = t ? tabDisplayName(t) : "";
  if (countEl) countEl.textContent = tabs.length > 1 ? (idx + 1) + "/" + tabs.length : "";
  const sheet = document.getElementById("tab-sheet-list");
  if (sheet) renderTabSheetRows(sheet);
}

function stepTab(dir) {
  if (tabs.length < 2) return;
  const idx = tabs.findIndex((t) => t.id === activeTabId);
  const next = tabs[(idx + dir + tabs.length) % tabs.length];
  if (next) activateTab(next.id);
}

function renderTabSheetRows(list) {
  list.innerHTML = "";
  tabs.forEach((t, i) => {
    const row = document.createElement("div");
    row.className = "sess-row tab-sheet-row" + (t.id === activeTabId ? " current" : "");
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    const st = tabStatus(t);
    const g = groupOf(t);
    let pane = firstLeaf(t.layoutRoot);
    let panes = 0;
    forEachPane(t.layoutRoot, () => { panes++; });
    const info = [String(i + 1)];
    let waiting = null;
    forEachPane(t.layoutRoot, (p) => { if (p.attention && !waiting) waiting = p.attention; });
    if (waiting) info.push(waiting);
    const peers = tabPeers(t);
    if (peers.length) info.push("also on " + peers.join(", "));
    if (g && g.name) info.push(g.name);
    if (panes > 1) info.push(panes + " panes");
    if (pane && pane.cwd) info.push(pane.cwd.replace(/^\/(Users|home)\/[^/]+/, "~"));
    row.innerHTML =
      '<span class="sess-id">' + (st ? '<span class="tab-dot ' + st + '"></span>' : "") +
        (g ? '<span class="tab-sheet-group" style="background:' + groupHex(g) + '"></span>' : "") +
        escapeHtml(tabDisplayName(t)) + "</span>" +
      '<span class="sess-info">' + escapeHtml(info.join(" · ")) + "</span>" +
      (t.id === activeTabId ? '<span class="sess-tag own">current</span>' : "");
    if (tabs.length > 1) {
      const kill = document.createElement("button");
      kill.type = "button";
      kill.className = "sess-kill";
      kill.title = "Close this tab (tap twice)";
      kill.setAttribute("aria-label", "Close tab");
      kill.innerHTML = icon("x", 14);
      kill.addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirmCloseTap(kill)) closeTab(t.id);   // re-renders this list
      });
      row.appendChild(kill);
    }
    // Long-press (or right-click) renames: the strip's double-click has no
    // equivalent on a phone.
    let lp = null, lpFired = false, lpFrom = null;
    const lpCancel = () => { if (lp) { clearTimeout(lp); lp = null; } };
    const rename = () => { closeTabSheet(); openRenameEditor(t.id); };
    row.addEventListener("touchstart", (e) => {
      if (e.target.closest(".sess-kill")) return;
      const p = e.touches[0];
      lpFrom = { x: p.clientX, y: p.clientY };
      lpFired = false;
      lpCancel();
      lp = setTimeout(() => { lp = null; lpFired = true; rename(); }, 550);
    }, { passive: true });
    row.addEventListener("touchmove", (e) => {
      const p = e.touches[0];
      if (lpFrom && Math.abs(p.clientX - lpFrom.x) + Math.abs(p.clientY - lpFrom.y) > 10) lpCancel();
    }, { passive: true });
    row.addEventListener("touchend", lpCancel, { passive: true });
    row.addEventListener("touchcancel", lpCancel, { passive: true });
    row.addEventListener("contextmenu", (e) => { e.preventDefault(); lpCancel(); rename(); });
    row.addEventListener("click", () => {
      if (lpFired) { lpFired = false; return; }
      closeTabSheet();
      if (t.id !== activeTabId) activateTab(t.id);
      else refocusTerminal();
    });
    row.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === row) row.click(); });
    list.appendChild(row);
  });
}

function closeTabSheet() {
  const root = document.getElementById("modal-root");
  if (root && root.querySelector("#tab-sheet-list")) root.innerHTML = "";
  document.removeEventListener("keydown", tabSheetKey, true);
}
function tabSheetKey(e) { if (e.key === "Escape") closeTabSheet(); }

function openTabSheet() {
  const root = document.getElementById("modal-root") || (() => {
    const d = document.createElement("div"); d.id = "modal-root"; document.body.appendChild(d); return d;
  })();
  root.innerHTML = "";
  const bg = document.createElement("div");
  bg.className = "modal-bg";
  const card = document.createElement("div");
  card.className = "modal-card tab-sheet";
  card.innerHTML =
    "<h2>Tabs</h2>" +
    '<div class="modal-sub">Hold a tab to rename it</div>' +
    '<div class="sess-list" id="tab-sheet-list"></div>' +
    '<div class="modal-actions">' +
      '<button class="modal-btn ghost" data-act="cancel">Close</button>' +
      '<button class="modal-btn" data-act="new">' + icon("plus", 14) + " New tab</button>" +
    "</div>";
  bg.appendChild(card);
  root.appendChild(bg);
  renderTabSheetRows(card.querySelector("#tab-sheet-list"));
  const cur = card.querySelector(".tab-sheet-row.current");
  if (cur) cur.scrollIntoView({ block: "nearest" });
  card.querySelector('[data-act="cancel"]').addEventListener("click", () => { closeTabSheet(); refocusTerminal(); });
  card.querySelector('[data-act="new"]').addEventListener("click", () => {
    closeTabSheet();
    const t = createTab();
    activateTab(t.id);
  });
  bg.addEventListener("click", (e) => { if (e.target === bg) { closeTabSheet(); refocusTerminal(); } });
  document.addEventListener("keydown", tabSheetKey, true);
}

// Shared shells have one size, the device in use. Using this page — mouse,
// touch, a key, coming back to the window — takes it back for the panes on
// screen, so a shell left phone-sized redraws for this screen at once.
let _claimAt = 0;
function claimSize() {
  const now = Date.now();
  if (now - _claimAt < 400) return;
  _claimAt = now;
  if (document.hidden) return;
  for (const t of tabs) forEachPane(t.layoutRoot, (p) => {
    if (p.sizeOwner !== false || !p.isOnScreen()) return;
    const ws = p.ws;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    p.sizeOwner = true;   // optimistic; the server confirms with "peers"
    try { ws.send(JSON.stringify({ t: "claim" })); } catch (_) {}
  });
}
function initSizeClaim() {
  for (const ev of ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"]) {
    window.addEventListener(ev, claimSize, { capture: true, passive: true });
  }
  window.addEventListener("focus", claimSize);
  document.addEventListener("visibilitychange", claimSize);
}

// A notification tap (sw.js) or a #session=… link: show the tab holding that
// shell.
function focusSession(id) {
  if (typeof id !== "string" || !id) return false;
  for (const t of tabs) {
    let hit = false;
    forEachPane(t.layoutRoot, (p) => { if (p.sessionId === id) hit = true; });
    if (hit) { activateTab(t.id); return true; }
  }
  return false;
}
function initSessionLinks() {
  const m = /(?:^|[#&])session=([A-Za-z0-9_-]{8,64})/.exec(location.hash || "");
  if (m) {
    focusSession(m[1]);
    history.replaceState(null, "", location.pathname + location.search);
  }
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", (e) => {
      if (e.data && e.data.type === "wt:open-session") focusSession(e.data.session);
    });
  }
}

function initTabSwitch() {
  const btn = document.getElementById("tab-switch");
  if (!btn) return;
  let sx = 0, sy = 0, swiped = false;
  btn.addEventListener("touchstart", (e) => {
    const p = e.touches[0];
    sx = p.clientX; sy = p.clientY; swiped = false;
  }, { passive: true });
  btn.addEventListener("touchend", (e) => {
    const p = e.changedTouches[0];
    const dx = p.clientX - sx, dy = p.clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped = true;
      stepTab(dx < 0 ? 1 : -1);    // swipe left = next, like paging
    }
  }, { passive: true });
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (swiped) { swiped = false; return; }
    openTabSheet();
  });
  updateTabSwitch();
}

// Move tab `tabId` to sit at `targetIdx` in the tabs array (index in the
// pre-move array; the tab may itself be currently there). No-op if it's
// already at that slot. Renders + saves.
// joinGroup: drop it into that group whatever its neighbours (a drop on the
// group's chip). Otherwise the tab joins a group when it lands between two of
// its tabs, and leaves its own when it lands outside it — unless it is the
// group's only tab, which then carries its group along.
function moveTab(tabId, targetIdx, joinGroup) {
  const fromIdx = tabs.findIndex((t) => t.id === tabId);
  if (fromIdx === -1) return;
  let to = Math.max(0, Math.min(targetIdx, tabs.length));
  // When dragging forward, splicing out first shifts indices down by 1.
  if (to > fromIdx) to--;
  const [t] = tabs.splice(fromIdx, 1);
  tabs.splice(to, 0, t);
  if (joinGroup != null) {
    t.groupId = joinGroup;
  } else {
    const left = tabs[to - 1], right = tabs[to + 1];
    const alone = t.groupId != null && !tabs.some((u) => u !== t && u.groupId === t.groupId);
    if (left && right && left.groupId != null && left.groupId === right.groupId) t.groupId = left.groupId;
    else if (!alone && t.groupId != null && !(left && left.groupId === t.groupId) && !(right && right.groupId === t.groupId)) t.groupId = null;
  }
  commitTabs();
}

// Move a whole group so its first tab sits at `targetIdx`.
function moveGroup(groupId, targetIdx) {
  const members = tabs.filter((t) => t.groupId === groupId);
  if (!members.length) return;
  const first = tabs.indexOf(members[0]);
  if (targetIdx >= first && targetIdx <= first + members.length) return;
  const before = tabs.slice(0, targetIdx).filter((t) => t.groupId === groupId).length;
  const rest = tabs.filter((t) => t.groupId !== groupId);
  let at = Math.max(0, Math.min(targetIdx - before, rest.length));
  // Never split another group: land after it instead.
  const host = rest[at - 1] && rest[at] && rest[at - 1].groupId != null && rest[at - 1].groupId === rest[at].groupId ? rest[at].groupId : null;
  if (host != null) { while (at < rest.length && rest[at].groupId === host) at++; }
  rest.splice(at, 0, ...members);
  tabs.splice(0, tabs.length, ...rest);
  commitTabs();
}

// Single delegated listener installed once at boot. Any click on a `.tab`
// or `.tab-close` inside `#tabs-list` is routed from here. This eliminates
// the possibility of duplicate handlers piling up across re-renders.
function installTabBarDelegates() {
  const list = document.getElementById("tabs-list");
  if (!list || list._delegateInstalled) return;
  list._delegateInstalled = true;

  // Drag state, scoped to the delegate closure.
  let dragId = null;             // id of the tab currently being dragged
  // Set on a drop or a long press so the click that may follow does not
  // activate a tab. Time-bounded: when no click follows (iPad, most drops) a
  // plain flag swallowed the next real tap on a tab.
  let suppressClickUntil = 0;
  const suppressNextClick = () => { suppressClickUntil = Date.now() + 400; };

  const clearDropMarkers = () => {
    for (const el of list.querySelectorAll(".drop-before,.drop-after,.drop-into")) {
      el.classList.remove("drop-before", "drop-after", "drop-into");
    }
  };

  let dragGroup = null;           // id of the group whose chip is being dragged

  list.addEventListener("click", (e) => {
    if (Date.now() < suppressClickUntil) { suppressClickUntil = 0; e.stopPropagation(); return; }
    const chip = e.target.closest(".tab-group-chip");
    if (chip && list.contains(chip)) {
      const g = groupById(parseInt(chip.dataset.groupId, 10));
      if (g) setGroupCollapsed(g, !g.collapsed);
      return;
    }
    const tabEl = e.target.closest(".tab");
    if (!tabEl || !list.contains(tabEl)) return;
    const id = parseInt(tabEl.dataset.tabId, 10);
    if (!Number.isFinite(id)) return;
    const closeBtn = e.target.closest(".tab-close");
    if (closeBtn) {
      e.stopPropagation();
      if (confirmCloseTap(closeBtn)) closeTab(id);
    } else if (id === activeTabId) {
      // Already switched on the press (mouse): the press moved the focus off
      // the terminal, so hand it back.
      refocusTerminal();
    } else {
      activateTab(id);
    }
  });

  // With a mouse, switch on the press, as Chrome does: a click whose pointer
  // moves a few pixels becomes a drag and never fires "click", which made a
  // switch take a second click. The element stays the same (the bar patches
  // in place), so the press can still go on into a drag. Touch keeps
  // switching on the tap: a press there may be the start of a scroll.
  list.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.ctrlKey || e.metaKey) return;
    if (e.target.closest(".tab-close, .tab-group-chip")) return;
    const tabEl = e.target.closest(".tab");
    if (!tabEl || !list.contains(tabEl)) return;
    const id = parseInt(tabEl.dataset.tabId, 10);
    if (Number.isFinite(id) && id !== activeTabId) activateTab(id);
  });

  // Right-click (or a long press on a touch screen): the tab's group menu, or
  // the group editor on a chip.
  const openMenuAt = (target, x, y) => {
    const chip = target.closest(".tab-group-chip");
    if (chip && list.contains(chip)) {
      const g = groupById(parseInt(chip.dataset.groupId, 10));
      if (g) openGroupEditor(g, chip);
      return true;
    }
    const tabEl = target.closest(".tab");
    if (tabEl && list.contains(tabEl)) {
      const id = parseInt(tabEl.dataset.tabId, 10);
      if (Number.isFinite(id)) { openTabMenu(id, x, y); return true; }
    }
    return false;
  };
  list.addEventListener("contextmenu", (e) => {
    if (openMenuAt(e.target, e.clientX, e.clientY)) e.preventDefault();
  });
  let pressTimer = null, pressFrom = null;
  const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
  list.addEventListener("touchstart", (e) => {
    cancelPress();
    const t = e.touches && e.touches.length === 1 ? e.touches[0] : null;
    if (!t) return;
    const target = e.target;
    pressFrom = { x: t.clientX, y: t.clientY };
    pressTimer = setTimeout(() => {
      pressTimer = null;
      if (openMenuAt(target, pressFrom.x, pressFrom.y)) suppressNextClick();
    }, 550);
  }, { passive: true });
  list.addEventListener("touchmove", (e) => {
    const t = e.touches && e.touches[0];
    if (pressFrom && t && Math.abs(t.clientX - pressFrom.x) + Math.abs(t.clientY - pressFrom.y) > 10) cancelPress();
  }, { passive: true });
  list.addEventListener("touchend", cancelPress, { passive: true });
  list.addEventListener("touchcancel", cancelPress, { passive: true });

  list.addEventListener("dblclick", (e) => {
    if (e.target.closest(".tab-close")) return;
    const dChip = e.target.closest(".tab-group-chip");
    if (dChip) { e.preventDefault(); const g = groupById(parseInt(dChip.dataset.groupId, 10)); if (g) openGroupEditor(g, dChip); return; }
    const tabEl = e.target.closest(".tab");
    if (!tabEl || !list.contains(tabEl)) return;
    const id = parseInt(tabEl.dataset.tabId, 10);
    if (!Number.isFinite(id)) return;
    if (!tabs.some((x) => x.id === id)) return;
    e.preventDefault();
    openRenameEditor(id);
  });

  // ---- Drag & drop reorder ------------------------------------------------
  list.addEventListener("dragstart", (e) => {
    const chipEl = e.target.closest(".tab-group-chip");
    if (chipEl && list.contains(chipEl)) {
      dragGroup = parseInt(chipEl.dataset.groupId, 10);
      chipEl.classList.add("dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", "group:" + dragGroup); } catch (_) {}
      }
      return;
    }
    const tabEl = e.target.closest(".tab");
    if (!tabEl || !list.contains(tabEl)) return;
    // Don't initiate a drag from the close button.
    if (e.target.closest(".tab-close")) { e.preventDefault(); return; }
    const id = parseInt(tabEl.dataset.tabId, 10);
    if (!Number.isFinite(id)) return;
    dragId = id;
    tabEl.classList.add("dragging");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      // Safari refuses to start a drag without setData().
      try { e.dataTransfer.setData("text/plain", String(id)); } catch (_) {}
    }
  });

  list.addEventListener("dragover", (e) => {
    if (dragId == null && dragGroup == null) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    const overTab = e.target.closest(".tab, .tab-group-chip");
    clearDropMarkers();
    if (!overTab || !list.contains(overTab)) return;
    // A tab dropped on a chip joins that group: light the chip up.
    if (overTab.classList.contains("tab-group-chip")) {
      if (dragId != null) overTab.classList.add("drop-into");
      else if (parseInt(overTab.dataset.groupId, 10) !== dragGroup) overTab.classList.add("drop-before");
      return;
    }
    // Don't mark the dragged tab itself.
    if (parseInt(overTab.dataset.tabId, 10) === dragId) return;
    const rect = overTab.getBoundingClientRect();
    const before = (e.clientX - rect.left) < rect.width / 2;
    overTab.classList.add(before ? "drop-before" : "drop-after");
  });

  list.addEventListener("dragleave", (e) => {
    // Only clear when leaving the list altogether.
    if (e.target === list) clearDropMarkers();
  });

  list.addEventListener("drop", (e) => {
    if (dragId == null && dragGroup == null) return;
    e.preventDefault();
    const overTab = e.target.closest(".tab");
    const overChip = e.target.closest(".tab-group-chip");
    let targetIdx;
    let joinGroup = null;
    if (overChip && list.contains(overChip)) {
      const g = groupById(parseInt(overChip.dataset.groupId, 10));
      const members = g ? groupTabs(g) : [];
      targetIdx = members.length ? tabs.indexOf(members[0]) : tabs.length;
      if (g && dragId != null) joinGroup = g.id;
    } else if (overTab && list.contains(overTab)) {
      const overId = parseInt(overTab.dataset.tabId, 10);
      const overIdx = tabs.findIndex((t) => t.id === overId);
      const rect = overTab.getBoundingClientRect();
      const before = (e.clientX - rect.left) < rect.width / 2;
      targetIdx = before ? overIdx : overIdx + 1;
    } else {
      // Dropped on empty part of the list → append.
      targetIdx = tabs.length;
    }
    const movedId = dragId, movedGroup = dragGroup;
    dragId = null; dragGroup = null;
    clearDropMarkers();
    suppressNextClick();
    if (movedGroup != null) moveGroup(movedGroup, targetIdx);
    else moveTab(movedId, targetIdx, joinGroup);
  });

  list.addEventListener("dragend", () => {
    dragId = null; dragGroup = null;
    clearDropMarkers();
    for (const el of list.querySelectorAll(".dragging")) el.classList.remove("dragging");
    refocusTerminal();
  });
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------
function btn(label, title, onclick, klass) {
  const b = document.createElement("button");
  if (label.startsWith("icon:")) {
    b.innerHTML = icon(label.slice(5));
    b.setAttribute("aria-label", title);
  } else {
    b.textContent = label;
  }
  b.title = title;
  if (klass) b.className = klass;
  b.addEventListener("click", (e) => { e.stopPropagation(); onclick(); });
  return b;
}

function installShortcuts() {
  window.addEventListener("keydown", (e) => {
    const meta = e.metaKey || e.ctrlKey;
    if (!meta) return;
    // Zen is checked before the activePane guard so it still works when nothing
    // is focused. Escape is deliberately NOT a way out: vim, less and every TUI
    // need it, and stealing it would break the terminal to save a keystroke.
    if (e.key.toLowerCase() === "z" && e.shiftKey && !e.altKey) {
      e.preventDefault(); e.stopPropagation();
      setZen(!zenMode);
      return;
    }
    // Command palette: Cmd+P (macOS) / Ctrl+Shift+P.
    if (e.key.toLowerCase() === "p" && (IS_MAC ? e.metaKey && !e.shiftKey : e.ctrlKey && e.shiftKey) && !e.altKey) {
      e.preventDefault(); e.stopPropagation();
      openPalette();
      return;
    }
    // Tabs from the keyboard: Ctrl+Shift+←/→ previous / next (wrapping),
    // Ctrl+Shift+1…8 by position, 9 the last. Ctrl+Shift because a browser
    // keeps ⌘1…9, ⌘T and Ctrl+Tab for its own tabs and never shows them to
    // the page. e.code for the digits: with Shift, e.key is "!" or "@".
    if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && tabs.length) {
      let target = null;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const shown = tabs.filter(tabIsShown);
        const i = shown.findIndex((t) => t.id === activeTabId);
        target = shown[(i + (e.key === "ArrowRight" ? 1 : -1) + shown.length) % shown.length];
      } else {
        const m = /^Digit([1-9])$/.exec(e.code || "");
        if (m) target = m[1] === "9" ? tabs[tabs.length - 1] : tabs[Number(m[1]) - 1];
      }
      if (target) {
        e.preventDefault(); e.stopPropagation();
        if (target.id !== activeTabId) activateTab(target.id);
        return;
      }
    }
    if (!activePane) return;
    const k = e.key.toLowerCase();
    const jumpCombo = IS_MAC ? e.metaKey && !e.shiftKey : e.ctrlKey && e.shiftKey;
    if ((e.key === "ArrowUp" || e.key === "ArrowDown") && jumpCombo && !e.altKey) {
      e.preventDefault(); e.stopPropagation();
      activePane.jumpPrompt(e.key === "ArrowUp" ? -1 : 1);
      return;
    }
    const findCombo = IS_MAC ? e.metaKey && !e.shiftKey : e.ctrlKey && e.shiftKey;
    if (k === "f" && findCombo && !e.altKey) {
      e.preventDefault(); e.stopPropagation();
      activePane.openSearch();
      return;
    }
    // Splits: Cmd+D / Cmd+Shift+D on a Mac, Ctrl+Shift+D / Ctrl+Shift+E
    // elsewhere. Plain Ctrl+D is EOF and must reach the shell (it used to
    // split the pane on Linux and Windows, and in a Mac browser).
    if (e.altKey) return;
    const splitRight = IS_MAC ? k === "d" && e.metaKey && !e.ctrlKey && !e.shiftKey : k === "d" && e.ctrlKey && e.shiftKey;
    const splitDown = IS_MAC ? k === "d" && e.metaKey && !e.ctrlKey && e.shiftKey : k === "e" && e.ctrlKey && e.shiftKey;
    if (splitRight || splitDown) {
      e.preventDefault(); e.stopPropagation();
      splitPane(activePane, splitRight ? "row" : "col");
    }
  }, true);
}

// A file dropped outside a pane would make the browser navigate to it and
// leave the terminal. Swallow it.
for (const ev of ["dragover", "drop"]) {
  window.addEventListener(ev, (e) => {
    if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")) e.preventDefault();
  });
}

window.addEventListener("resize", () =>
  requestAnimationFrame(() => forEachPane(getLayoutRoot(), (p) => p.fitDebounced())),
);

function newTerminalTab() {
  const tab = createTab();
  activateTab(tab.id);
}

// Opening the app with nothing to restore: if shells are already alive on the
// server, ask — a new terminal, or one (or all) of those — instead of starting
// yet another shell every launch. With none alive there is nothing to ask.
async function bootFresh() {
  let list = [];
  try {
    const r = await fetch("/api/sessions", { credentials: "include" });
    if (r.ok) list = ((await r.json()).sessions || []).filter((x) => !x.exited);
  } catch (_) {}
  if (!list.length || tabs.length) { if (!tabs.length) newTerminalTab(); return; }
  openExistingSessionModal({ start: true, list });
}

// ---------------------------------------------------------------------------
// Tab status, automatic names, notifications (shell integration consumers)
// ---------------------------------------------------------------------------
const LONG_COMMAND_MS = 15000;
// Latest WebSocket round trip, and the predictive-echo thresholds.
let LAST_RTT = 0;
const PREDICT_MIN_RTT = 70;        // ms; on the LAN (≈10 ms) the real echo is instant anyway
const PREDICT_TIMEOUT_MS = 1500;   // no echo by then: stop showing the prediction

// The WebGL renderer caches every (glyph, foreground, background) it draws in
// a texture atlas shared by all panes, and never evicts: full pages are merged
// into ever larger ones (up to the GPU's texture limit). Truecolor TUIs that
// animate colours (Claude Code's spinner, gradients, diffs) mint new entries
// all day, and the web view grew past 1 GB — several GB under a stress test,
// until the OS killed it. Clearing the atlas keeps the big pages, so past the
// budget every pane drops its WebGL renderer (which frees the shared atlas)
// and gets a fresh one. Costs one redraw.
const ATLAS_BUDGET_BYTES = 32 * 1024 * 1024;
const _atlasCanvases = new Set();
let _atlasRebuildQueued = false;
function checkAtlasBudget() {
  if (_atlasRebuildQueued) return;
  let bytes = 0;
  for (const c of _atlasCanvases) bytes += c.width * c.height * 4;
  if (bytes <= ATLAS_BUDGET_BYTES) return;
  _atlasRebuildQueued = true;
  setTimeout(() => {
    _atlasRebuildQueued = false;
    const live = [];
    for (const t of tabs) forEachPane(t.layoutRoot, (p) => { if (p.webgl && p.term && !p.disposed) live.push(p); });
    // All of them first: the atlas is only freed once nobody holds it.
    for (const p of live) p._syncWebglRenderer(false);
    _atlasCanvases.clear();
    for (const p of live) {
      p._syncWebglRenderer(true);
      p.reloadImageAddon();
      try { p.term.refresh(0, p.term.rows - 1); } catch (_) {}
    }
  }, 0);
}

const _charWidthCache = new Map();
function measureCharWidth(fontFamily, fontSize) {
  const key = fontFamily + "|" + fontSize;
  if (_charWidthCache.has(key)) return _charWidthCache.get(key);
  const c = document.createElement("canvas").getContext("2d");
  c.font = fontSize + "px " + fontFamily;
  const w = c.measureText("M".repeat(20)).width / 20;
  _charWidthCache.set(key, w);
  return w;
}   // commands longer than this notify when they finish off-screen

function latencyLabel() {
  const rtt = (activePane && activePane.rtt) || LAST_RTT;
  const host = location.hostname;
  const via = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host) ? "local network" : "internet";
  return rtt ? `${rtt} ms · ${via}` : `— · ${via}`;
}

function tabOfPane(pane) {
  for (const t of tabs) {
    let hit = false;
    forEachPane(t.layoutRoot, (p) => { if (p === pane) hit = true; });
    if (hit) return t;
  }
  return null;
}

let _tabRenderQueued = false;
function scheduleTabRender() {
  if (_tabRenderQueued) return;
  _tabRenderQueued = true;
  requestAnimationFrame(() => { _tabRenderQueued = false; renderTabBar(); });
}

function tabStatus(t) {
  let running = false, failed = false, unseen = false, attention = false;
  forEachPane(t.layoutRoot, (p) => {
    if (p.attention) attention = true;
    if (p.running) running = true;
    if (p.failedUnseen) failed = true;
    if (p.unseen) unseen = true;
  });
  // A program asked for you (Claude Code waiting or asking permission): above
  // everything, because nothing moves on until you answer.
  if (attention) return "attention";
  if (running) return "running";
  if (failed) return "failed";
  if (unseen && t.id !== activeTabId) return "unseen";
  return null;
}

function dirLabel(cwd) {
  if (!cwd) return null;
  if (/^\/(Users|home)\/[^/]+\/?$/.test(cwd) || cwd === "/root") return "~";
  const parts = cwd.split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1] : "/";
}

function tabDisplayName(t) {
  if (t.custom) return t.name;
  let pane = null;
  if (t.lastActivePaneId != null) forEachPane(t.layoutRoot, (p) => { if (p.id === t.lastActivePaneId) pane = p; });
  if (!pane) pane = firstLeaf(t.layoutRoot);
  const dir = pane && dirLabel(pane.cwd);
  if (pane && pane.running && pane.cmd) return dir ? `${pane.cmd} · ${dir}` : pane.cmd;
  return dir || t.name;
}

function fmtDuration(ms) {
  const s = Math.round(ms / 1000);
  if (s < 60) return s + " s";
  const m = Math.floor(s / 60);
  return m < 60 ? `${m} min ${s % 60} s` : `${Math.floor(m / 60)} h ${m % 60} min`;
}

// Tell the user about something that happened in a pane they are not looking
// at: a system notification (iOS app, or the browser with permission), plus a
// toast when the page itself is in front. Nothing when the pane is on screen.
// `explicit` marks notifications a program asked for (OSC 9 / 777).
function notify(pane, title, body, explicit) {
  // A visible but unfocused window (behind another app) is not "looking":
  // document.hidden stays false there, notably in WebKitGTK (Linux app).
  // The iOS/Mac app is left as it was; WKWebView's focus is not reliable.
  const unfocused = !(IS_NATIVE && window.__WT_NATIVE__.platform === "ios") && !document.hasFocus();
  if (pane.isOnScreen() && !unfocused) return;
  // A program's own notification (Claude Code: "needs your permission",
  // "waiting for your input") marks the tab until you type in it.
  if (explicit) { pane.attention = title; scheduleTabRender(); }
  const t = tabOfPane(pane);
  const where = t ? tabDisplayName(t) : "Terminal";
  const fullTitle = `${where} · ${title}`;
  if (IS_NATIVE) {
    nativePost({ type: "notify", title: fullTitle, body, tabId: t ? t.id : null, workspace: WORKSPACE_ID });
  } else if ((document.hidden || unfocused) && !pushIsOn() && "Notification" in window && Notification.permission === "granted") {
    try {
      const n = new Notification(fullTitle, { body, tag: "wt-" + (t ? t.id : "x"), icon: "/icons/icon-192.png" });
      n.onclick = () => { window.focus(); if (t) activateTab(t.id); n.close(); };
    } catch (_) {}
  }
  if (!document.hidden) showToast(fullTitle + (body ? " — " + body : ""), t ? () => activateTab(t.id) : null);
}

function showToast(text, onClick) {
  let box = document.getElementById("wt-toasts");
  if (!box) {
    box = document.createElement("div");
    box.id = "wt-toasts";
    document.body.appendChild(box);
  }
  const el = document.createElement("button");
  el.type = "button";
  el.className = "wt-toast";
  el.innerHTML = icon("bell", 14) + "<span></span>";
  el.querySelector("span").textContent = text;
  el.addEventListener("click", () => { el.remove(); if (onClick) onClick(); });
  box.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

// ---------------------------------------------------------------------------
// Command palette (Cmd+P / Ctrl+Shift+P, the key bar's "comandos", or Cmd+P in
// the iOS app): tabs by name, actions, and saved commands ("snippets", stored
// per account with the other preferences).
// ---------------------------------------------------------------------------
const DEFAULT_SNIPPETS = ["claude", "claude -c", "claude --resume", "git status", "git pull"];

function snippets() {
  return Array.isArray(prefs.snippets) ? prefs.snippets : DEFAULT_SNIPPETS;
}

function saveSnippets(list) {
  savePrefs({ snippets: list.slice(0, 40) });
}

function fuzzyScore(q, text) {
  if (!q) return 1;
  q = q.toLowerCase(); text = text.toLowerCase();
  const idx = text.indexOf(q);
  if (idx >= 0) return 100 - idx;
  let ti = 0, score = 0;
  for (const ch of q) {
    const f = text.indexOf(ch, ti);
    if (f < 0) return 0;
    score += f === ti ? 2 : 1;
    ti = f + 1;
  }
  return score;
}

function paletteItems(q) {
  const items = [];
  for (const t of tabs) {
    const g = groupOf(t);
    items.push({ group: "Tabs", icon: "window", label: tabDisplayName(t),
      hint: [g ? groupLabel(g) : "", t.id === activeTabId ? "actual" : ""].filter(Boolean).join(" · "),
      run: () => activateTab(t.id) });
  }
  const act = (label, ic, run, hint) => items.push({ group: "Acciones", icon: ic, label, run, hint: hint || "" });
  // A browser keeps Ctrl+T for itself; the apps (and a Mac) have their own.
  act("New tab", "plus", () => wt.newTab(), IS_MAC ? "⌘T" : IS_NATIVE ? "Ctrl+Shift+T" : "");
  act("Split right", "splitRight", () => activePane && splitPane(activePane, "row"), IS_MAC ? "⌘D" : "Ctrl+Shift+D");
  act("Split down", "splitDown", () => activePane && splitPane(activePane, "col"), IS_MAC ? "⇧⌘D" : "Ctrl+Shift+E");
  act("Find in terminal", "search", () => activePane && activePane.openSearch(), IS_MAC ? "⌘F" : "Ctrl+Shift+F");
  act("Clear terminal", "x", () => { try { activePane.term.clear(); } catch (_) {} });
  act("Rename tab", "pencil", () => { if (activeTabId != null) openRenameEditor(activeTabId); });
  {
    const t = currentTab();
    const g = groupOf(t);
    if (t && !g) act("Add tab to new group", "layers", () => { const ng = createGroup([t.id]); openGroupEditor(ng); });
    for (const og of groups) if (t && og !== g) act(`Move tab to group: ${groupLabel(og)}`, "layers", () => setTabGroup(t.id, og.id));
    if (g) {
      act(`Group options: ${groupLabel(g)}…`, "layers", () => openGroupEditor(g));
      act("Remove tab from group", "x", () => setTabGroup(t.id, null));
      act("New tab in this group", "plus", () => newTabInGroup(g));
    }
  }
  act("Export as HTML", "download", () => activePane && activePane.exportHtml());
  act("Open existing session…", "history", () => openExistingSessionModal());
  act("Apariencia…", "palette", () => openAppearanceModal());
  act(zenMode ? "Exit zen mode" : "Zen mode", zenMode ? "minimize" : "maximize", () => setZen(!zenMode));
  act(keybarHidden() ? "Show keys (esc, ctrl, arrows…)" : "Hide keys", "rows", toggleKeybar);
  for (const sn of snippets()) {
    items.push({ group: "Commands", icon: "play", label: sn, snippet: sn, hint: "↵ run · ⇧↵ type",
      run: (insertOnly) => { if (activePane) { activePane.term.paste(sn); if (!insertOnly) activePane.sendInput("\r"); activePane.term.focus(); } } });
  }
  let out = items.map((it) => ({ ...it, score: fuzzyScore(q, it.label) })).filter((it) => it.score > 0);
  if (q) out.sort((a, b) => b.score - a.score);
  if (q && !snippets().includes(q)) {
    out.push({ group: "Commands", icon: "play", label: `Run: ${q}`, hint: "once",
      run: () => { if (activePane) { activePane.term.paste(q); activePane.sendInput("\r"); activePane.term.focus(); } } });
    out.push({ group: "Commands", icon: "plus", label: `Save command: ${q}`, hint: "",
      run: () => { saveSnippets([q, ...snippets()]); } });
  }
  return out;
}

function openPalette() {
  if (document.getElementById("wt-palette")) return;
  const wrap = document.createElement("div");
  wrap.id = "wt-palette";
  wrap.className = "palette-bg";
  wrap.innerHTML = '<div class="palette" role="dialog" aria-label="Commands">' +
    '<div class="palette-input">' + icon("command", 15) +
    '<input id="wt-palette-q" type="text" placeholder="Search tabs, actions or commands…" autocomplete="off" autocapitalize="off" spellcheck="false" /></div>' +
    '<div class="palette-list" id="wt-palette-list"></div></div>';
  document.body.appendChild(wrap);
  const input = wrap.querySelector("#wt-palette-q");
  const list = wrap.querySelector("#wt-palette-list");
  let items = [], sel = 0;

  const close = () => { wrap.remove(); try { activePane && activePane.term.focus(); } catch (_) {} };
  const render = () => {
    items = paletteItems(input.value.trim());
    sel = Math.min(sel, Math.max(0, items.length - 1));
    let lastGroup = null;
    list.innerHTML = "";
    items.forEach((it, i) => {
      if (it.group !== lastGroup) {
        const h = document.createElement("div");
        h.className = "palette-group";
        h.textContent = it.group;
        list.appendChild(h);
        lastGroup = it.group;
      }
      const row = document.createElement("div");
      row.className = "palette-item" + (i === sel ? " on" : "");
      row.innerHTML = icon(it.icon, 15) + '<span class="pl"></span><span class="ph"></span>' +
        (it.snippet ? '<button type="button" class="pdel" title="Delete command">' + icon("x", 13) + "</button>" : "");
      row.querySelector(".pl").textContent = it.label;
      row.querySelector(".ph").textContent = it.hint || "";
      row.addEventListener("click", (e) => {
        if (e.target.closest(".pdel")) {
          e.stopPropagation();
          saveSnippets(snippets().filter((x) => x !== it.snippet));
          render();
          return;
        }
        close();
        it.run(false);
      });
      list.appendChild(row);
      if (i === sel) row.scrollIntoView({ block: "nearest" });
    });
    if (!items.length) list.innerHTML = '<div class="palette-empty">No results</div>';
  };
  input.addEventListener("input", () => { sel = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
    else if (e.key === "Enter") { e.preventDefault(); const it = items[sel]; close(); if (it) it.run(e.shiftKey); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
  });
  wrap.addEventListener("pointerdown", (e) => { if (e.target === wrap) close(); });
  render();
  input.focus();
}

// ---------------------------------------------------------------------------
// Login expiry. When the Cloudflare Access (or app) session runs out, every
// request is redirected to a login page, which a WebSocket or fetch cannot
// follow — the panes just keep "reconnecting". Ask /api/me without following
// redirects: a redirect or 401/403 means the session is gone, so reload the
// page, which lands on the login. A network error means offline: keep trying.
// ---------------------------------------------------------------------------
let _authCheckAt = 0;
async function checkAuthAndRecover(force) {
  const now = Date.now();
  if (!force && now - _authCheckAt < 10000) return;
  _authCheckAt = now;
  let r;
  try {
    r = await fetch("/api/me", { credentials: "include", redirect: "manual", cache: "no-store" });
  } catch (_) {
    return;   // offline or server down — the panes' own retries cover that
  }
  const ct = (r.headers.get("content-type") || "").toLowerCase();
  const lost = r.type === "opaqueredirect" || r.status === 401 || r.status === 403 ||
    (r.ok && !ct.includes("json"));
  if (lost) {
    showToast("Session expired — opening the sign-in page…");
    setTimeout(() => location.reload(), 600);
  }
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkAuthAndRecover(); reportAllVisibility(); });
window.addEventListener("focus", () => reportAllVisibility());
window.addEventListener("blur", () => reportAllVisibility());
function reportAllVisibility() {
  for (const t of tabs) forEachPane(t.layoutRoot, (p) => { try { p.reportVisibility(); } catch (_) {} });
}

// ---------------------------------------------------------------------------
// Native app bridge (ios/). The app injects window.__WT_NATIVE__ and listens on
// the "wtEvent" message handler; it drives the page through window.wt. In a
// plain browser nativePost is a no-op and window.wt is just unused.
// ---------------------------------------------------------------------------
const IS_NATIVE = !!window.__WT_NATIVE__;
// The apps hand links to the system (default browser); WKWebView's
// window.open path drops them on the Mac.
function openLink(uri) {
  if (!/^https?:\/\//i.test(uri)) return;
  // App version 3+ opens it natively; older installs keep window.open.
  if (IS_NATIVE && (window.__WT_NATIVE__.version || 0) >= 3) { nativePost({ type: "open", url: uri }); return; }
  const w = window.open(uri, "_blank", "noopener,noreferrer");
  if (w) w.opener = null;
}

function nativePost(msg) {
  try { window.webkit.messageHandlers.wtEvent.postMessage(msg); } catch (_) {}
}

// Tell the app whether the keyboard focus is in a terminal (vs. the find bar,
// the palette, a dialog), so it only takes over Control+letter there.
if (IS_NATIVE) {
  const reportFocus = () => {
    const el = document.activeElement;
    nativePost({ type: "focus", terminal: !!(el && el.classList && el.classList.contains("xterm-helper-textarea")) });
  };
  document.addEventListener("focusin", reportFocus);
  document.addEventListener("focusout", () => setTimeout(reportFocus, 0));
}

let _tabsReportTimer = null;
function reportTabsToNative() {
  if (!IS_NATIVE) return;
  clearTimeout(_tabsReportTimer);
  _tabsReportTimer = setTimeout(() => {
    nativePost({
      type: "tabs",
      workspace: WORKSPACE_ID,
      active: activeTabId,
      tabs: tabs.map((t) => ({ id: t.id, name: t.name })),
    });
  }, 300);
}

function pasteIntoActive(text) {
  if (text && activePane && activePane.term) {
    try { activePane.term.paste(text); activePane.term.focus(); } catch (_) {}
  }
}

window.wt = {
  // For automated tests: the focused pane's xterm instance.
  activeTerm() { return activePane ? activePane.term : null; },
  newTab() { const t = createTab(); activateTab(t.id); },
  closeTab() { if (activeTabId != null) closeTab(activeTabId); },
  // 1-based position, like Cmd+1…9; 9 is always the last tab.
  switchTab(n) {
    const t = n >= 9 ? tabs[tabs.length - 1] : tabs[n - 1];
    if (t) activateTab(t.id);
  },
  switchTabId(id) { if (tabs.some((t) => t.id === id)) activateTab(id); },
  split(dir) { if (activePane) splitPane(activePane, dir === "down" ? "col" : "row"); },
  find() { if (activePane) activePane.openSearch(); },
  clear() { try { activePane && activePane.term.clear(); } catch (_) {} },
  reconnect() {
    checkAuthAndRecover(true);
    for (const t of tabs) forEachPane(t.layoutRoot, (p) => p.reconnectNow());
  },
  palette() { openPalette(); },
  setTopInset(px) { document.documentElement.style.setProperty("--wt-top-extra", (Number(px) || 0) + "px"); },
  copied(n) { if (activePane) activePane.flashStatus(`Copied · ${n} characters`); },
  // Raw bytes to the active shell (the app's Control+letter path).
  sendInput(d) { if (activePane && typeof d === "string") activePane.sendInput(d); },
  jumpPrompt(dir) { if (activePane) activePane.jumpPrompt(dir); },
  pasteText: pasteIntoActive,
  pasteImage(base64, mime) {
    if (!activePane) return;
    try {
      const bin = atob(base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const ext = (mime.split("/")[1] || "png").replace("jpeg", "jpg");
      activePane.uploadImages([new File([bytes], "pasted." + ext, { type: mime })]);
    } catch (_) {}
  },
};

// ---------------------------------------------------------------------------
// Web Push (server side: push.js). Notifications that arrive with the app
// closed: Claude Code waiting for you, a long command finished. On iOS only
// from the home-screen app (iOS 16.4+); Safari tabs have no PushManager.
// ---------------------------------------------------------------------------
const PUSH_LS = "wt-push-endpoint";

function pushSupported() {
  return !IS_NATIVE && window.isSecureContext && "serviceWorker" in navigator &&
    "PushManager" in window && "Notification" in window;
}

function pushIsOn() {
  try { return !!localStorage.getItem(PUSH_LS) && Notification.permission === "granted"; } catch (_) { return false; }
}

function b64urlToBytes(s) {
  const pad = "=".repeat((4 - (s.length % 4)) % 4);
  const raw = atob((s + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

function deviceLabel() {
  const ua = navigator.userAgent;
  const dev = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) || (navigator.maxTouchPoints > 1 && /Mac/.test(ua)) ? "iPad"
    : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : /Windows/.test(ua) ? "Windows" : "Navegador";
  const br = /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "";
  return br ? dev + " · " + br : dev;
}

const jsonPost = (url, body) => fetch(url, {
  method: "POST", credentials: "include",
  headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}),
}).then(async (r) => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || r.status); return j; });

async function enablePush() {
  // Ask first, while the tap still counts as a user gesture (Safari requires it).
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("permission denied by the browser");
  const info = await fetch("/api/push", { credentials: "include" }).then((r) => r.json());
  if (!info.enabled || !info.key) throw new Error("push is not available on the server");
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  // A subscription made with another server key cannot be reused.
  if (sub && sub.options && sub.options.applicationServerKey) {
    const cur = new Uint8Array(sub.options.applicationServerKey);
    const want = b64urlToBytes(info.key);
    if (cur.length !== want.length || cur.some((b, i) => b !== want[i])) { await sub.unsubscribe(); sub = null; }
  }
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64urlToBytes(info.key) });
  await jsonPost("/api/push/subscribe", { subscription: sub.toJSON(), label: deviceLabel() });
  try { localStorage.setItem(PUSH_LS, sub.endpoint); } catch (_) {}
  await jsonPost("/api/push/test").catch(() => {});
  showToast("Push notifications enabled on this device");
}

async function disablePush() {
  let endpoint = null;
  try { endpoint = localStorage.getItem(PUSH_LS); localStorage.removeItem(PUSH_LS); } catch (_) {}
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) { endpoint = sub.endpoint; await sub.unsubscribe(); }
  } catch (_) {}
  if (endpoint) await jsonPost("/api/push/unsubscribe", { endpoint }).catch(() => {});
  showToast("Push notifications disabled on this device");
}

// ---------------------------------------------------------------------------
// Context menu: right-click (trackpad / mouse) or long-press on a terminal.
// Only in the iOS app and on touch devices; a desktop browser keeps its own.
// ---------------------------------------------------------------------------
function closeContextMenu() {
  const m = document.getElementById("wt-ctx");
  if (m) m.remove();
}

// A floating menu like the terminal's context menu, placed at (x, y) or under
// `anchor`, that closes on a tap outside it or on Escape.
function showFloatingMenu(menu, x, y, anchor) {
  closeContextMenu();
  menu.id = "wt-ctx";
  document.body.appendChild(menu);
  const r = menu.getBoundingClientRect();
  if (anchor) {
    const a = anchor.getBoundingClientRect();
    x = a.left; y = a.bottom + 4;
  } else if (x == null) {
    x = (innerWidth - r.width) / 2; y = 60;
  }
  menu.style.left = Math.max(6, Math.min(x, innerWidth - r.width - 6)) + "px";
  menu.style.top = Math.max(6, Math.min(y, innerHeight - r.height - 6)) + "px";
  const away = (e) => {
    if (!document.body.contains(menu)) return done();
    if (!menu.contains(e.target)) { closeContextMenu(); done(); }
  };
  const esc = (e) => { if (e.key === "Escape") { e.preventDefault(); closeContextMenu(); done(); refocusTerminal(); } };
  const done = () => {
    document.removeEventListener("pointerdown", away, true);
    document.removeEventListener("keydown", esc, true);
  };
  // Registered at once, not on a timer: a key pressed right after opening
  // (Esc in the rename field) must already find them. The pointerdown that
  // opened the menu has already passed (menus open on click, dblclick,
  // contextmenu or a long-press timer), so it cannot close it.
  document.addEventListener("pointerdown", away, true);
  document.addEventListener("keydown", esc, true);
}

function refocusTerminal() {
  if (activePane && activePane.term) { try { activePane.term.focus(); } catch (_) {} }
}

// Rename a tab in a small editor under it, styled like the rest of the app
// (the browser's prompt() was unstyled and, in the Mac app, could open twice).
// Enter saves, Esc cancels; an empty name goes back to the automatic one.
function openRenameEditor(tabId) {
  const t = tabs.find((u) => u.id === tabId);
  if (!t) return;
  const open = document.querySelector("#wt-ctx.rename-editor");
  if (open && open.dataset.tabId === String(tabId)) { const i = open.querySelector("input"); if (i) i.focus(); return; }
  const anchor = document.querySelector('#tabs-list .tab[data-tab-id="' + tabId + '"]');
  const menu = document.createElement("div");
  menu.className = "ctx-menu rename-editor";
  menu.dataset.tabId = String(tabId);
  menu.innerHTML =
    '<form class="rn-form">' +
    '<input type="text" class="grp-name" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tab name" />' +
    '<div class="rn-hint">Empty: automatic name</div>' +
    '<div class="rn-actions"><button type="button" data-act="cancel">Cancel</button>' +
    '<button type="submit" class="primary">Save</button></div></form>';
  const input = menu.querySelector("input");
  input.value = t.custom ? t.name : "";
  input.placeholder = tabDisplayName(t);
  let saved = false;
  const save = () => {
    if (saved) return;
    saved = true;
    closeContextMenu();
    if (tabs.includes(t)) renameTab(t.id, input.value.trim().slice(0, 80));
    refocusTerminal();
  };
  menu.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); save(); });
  menu.querySelector('[data-act="cancel"]').addEventListener("click", () => { closeContextMenu(); refocusTerminal(); });
  showFloatingMenu(menu, null, null, anchor);
  // Synchronously, inside the tap: iOS only raises the keyboard for a focus()
  // made while handling the user's gesture.
  input.focus();
  input.select();
}

function swatch(hex) { return '<span class="grp-swatch" style="background:' + hex + '"></span>'; }

function openTabMenu(tabId, x, y) {
  const t = tabs.find((u) => u.id === tabId);
  if (!t) return;
  const g = groupOf(t);
  const rows = [];
  if (!g) rows.push(["new-group", icon("layers"), "Add tab to new group"]);
  else rows.push(["new-group", icon("layers"), "Move to new group"]);
  for (const og of groups) {
    if (og === g) continue;
    rows.push(["group:" + og.id, swatch(groupHex(og)), (g ? "Move to " : "Add to ") + escapeHtml(groupLabel(og))]);
  }
  if (g) rows.push(["ungroup-tab", icon("x"), "Remove from group"]);
  rows.push(["rename", icon("pencil"), "Rename tab"]);
  if (tabs.length > 1) rows.push(["close", icon("x"), "Close tab"]);

  const menu = document.createElement("div");
  menu.className = "ctx-menu tab-menu";
  menu.innerHTML = rows.map(([act, ic, label]) =>
    '<button type="button" data-act="' + act + '">' + ic + "<span>" + label + "</span></button>").join("");
  menu.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    closeContextMenu();
    if (act === "new-group") {
      const ng = createGroup([t.id]);
      const chip = document.querySelector('.tab-group-chip[data-group-id="' + ng.id + '"]');
      openGroupEditor(ng, chip);
      return;
    }
    if (act.startsWith("group:")) setTabGroup(t.id, parseInt(act.slice(6), 10));
    else if (act === "ungroup-tab") setTabGroup(t.id, null);
    else if (act === "rename") { openRenameEditor(t.id); return; }
    else if (act === "close") closeTab(t.id);
    refocusTerminal();
  });
  showFloatingMenu(menu, x, y);
}

// Chrome's group bubble: name, colour, and what to do with the whole group.
function openGroupEditor(g, anchor) {
  if (!anchor) anchor = document.querySelector('.tab-group-chip[data-group-id="' + g.id + '"]');
  const menu = document.createElement("div");
  menu.className = "ctx-menu group-editor";
  menu.innerHTML =
    '<input type="text" class="grp-name" maxlength="60" placeholder="Name this group" autocomplete="off" autocapitalize="off" spellcheck="false" />' +
    '<div class="grp-colors">' + GROUP_COLORS.map((c) =>
      '<button type="button" class="grp-color' + (c.id === g.color ? " on" : "") + '" data-color="' + c.id + '" title="' + c.label +
      '" aria-label="' + c.label + '" style="--g:' + c.hex + '"></button>').join("") + "</div>" +
    '<button type="button" data-act="new-tab">' + icon("plus") + "<span>New tab in group</span></button>" +
    '<button type="button" data-act="collapse">' + icon(g.collapsed ? "maximize" : "minimize") + "<span>" + (g.collapsed ? "Expand group" : "Collapse group") + "</span></button>" +
    '<button type="button" data-act="ungroup">' + icon("layers") + "<span>Ungroup</span></button>" +
    '<button type="button" data-act="close-group" class="danger">' + icon("x") + "<span>Close group</span></button>";
  const input = menu.querySelector(".grp-name");
  input.value = g.name;
  input.addEventListener("input", () => {
    g.name = input.value.trim().slice(0, 60);
    renderTabBar();
    saveWorkspace();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); closeContextMenu(); refocusTerminal(); }
  });
  menu.addEventListener("click", (e) => {
    const c = e.target.closest(".grp-color");
    if (c) {
      g.color = c.dataset.color;
      for (const b of menu.querySelectorAll(".grp-color")) b.classList.toggle("on", b === c);
      commitTabs();
      return;
    }
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    closeContextMenu();
    if (act === "new-tab") newTabInGroup(g);
    else if (act === "collapse") setGroupCollapsed(g, !g.collapsed);
    else if (act === "ungroup") ungroup(g);
    else if (act === "close-group") closeGroup(g);
    refocusTerminal();
  });
  showFloatingMenu(menu, null, null, anchor);
  // A phone's keyboard would cover half the screen just to show the menu.
  if (!window.matchMedia(TOUCH_MQ).matches) { input.focus(); input.select(); }
}

// The terminal is a canvas: a finger cannot select in it, and URLs that the
// app wrapped onto several rows are not one link to xterm. These helpers read
// the buffer as text instead.
const URL_RE = /https?:\/\/[^\s<>"'`]+/g;
// Drop trailing punctuation, and a ")" that closes something outside the URL.
function trimUrl(u) {
  const strip = (v) => v.replace(/[.,;:!?'"»”’>\]}]+$/, "");
  u = strip(u);
  while (u.endsWith(")") && (u.match(/\(/g) || []).length < (u.match(/\)/g) || []).length) u = strip(u.slice(0, -1));
  return u;
}

// Logical line (soft-wrapped rows joined) under a point, plus the offset of
// the touched cell in it.
function lineAtPoint(pane, x, y) {
  const term = pane.term;
  const screen = pane.host.querySelector(".xterm-screen");
  if (!term || !screen) return null;
  const r = screen.getBoundingClientRect();
  const cw = r.width / term.cols, ch = r.height / term.rows;
  if (!(cw > 0 && ch > 0)) return null;
  const buf = term.buffer.active;
  const col = Math.max(0, Math.min(term.cols - 1, Math.floor((x - r.left) / cw)));
  let row = buf.viewportY + Math.max(0, Math.min(term.rows - 1, Math.floor((y - r.top) / ch)));
  let start = row;
  while (start > 0 && buf.getLine(start) && buf.getLine(start).isWrapped) start--;
  let text = "", offset = 0;
  for (let i = start; i < buf.length; i++) {
    const l = buf.getLine(i);
    if (!l || (i > start && !l.isWrapped)) break;
    if (i === row) offset = text.length + col;
    text += l.translateToString(i + 1 < buf.length && buf.getLine(i + 1) && buf.getLine(i + 1).isWrapped ? false : true);
  }
  return { text, offset };
}

function urlAtPoint(pane, x, y) {
  const hit = lineAtPoint(pane, x, y);
  if (!hit) return null;
  for (const m of hit.text.matchAll(URL_RE)) {
    const u = trimUrl(m[0]);
    if (hit.offset >= m.index && hit.offset < m.index + u.length) return u;
  }
  // Not under the finger, but the only URL on the line: still what was meant.
  const all = [...hit.text.matchAll(URL_RE)];
  return all.length === 1 ? trimUrl(all[0][0]) : null;
}

// ---------------------------------------------------------------------------
// Files named in the output: tap (or Cmd/Ctrl+click) a path to see it
// ---------------------------------------------------------------------------
// Candidates are absolute paths, ~/paths and relative paths with a slash or an
// extension; each is checked against the server (and cached) before it is
// shown as a link, so ordinary words never light up.
const FILE_RE = /(?:~|\.{1,2})?\/?[\w.@+-]+(?:\/[\w.@+-]+)*/g;
const _fileStat = new Map();   // resolved path -> { at, info|null }

function fileCandidates(text) {
  const out = [];
  for (const m of text.matchAll(FILE_RE)) {
    let p = m[0], start = m.index;
    p = p.replace(/[.,;:]+$/, "");
    if (p.length < 3 || /^\d+(\.\d+)*$/.test(p)) continue;
    const pathLike = p.includes("/") || /\.[A-Za-z][A-Za-z0-9]{0,7}$/.test(p);
    if (!pathLike) continue;
    // Part of a URL: the URL link handles it.
    const before = text.slice(0, start);
    if (/[a-z]+:\/\/\S*$/i.test(before)) continue;
    out.push({ text: p, start, end: start + p.length });
  }
  return out;
}

function resolvePanePath(pane, p) {
  if (p.startsWith("/") || p.startsWith("~")) return p;
  if (!pane.cwd) return null;
  const parts = (pane.cwd + "/" + p).split("/");
  const st = [];
  for (const x of parts) { if (!x || x === ".") continue; if (x === "..") st.pop(); else st.push(x); }
  return "/" + st.join("/");
}

async function statFiles(paths) {
  const now = Date.now();
  const need = paths.filter((p) => { const c = _fileStat.get(p); return !c || now - c.at > 30000; });
  if (need.length) {
    try {
      const r = await fetch("/api/file/stat", {
        method: "POST", credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ paths: need.slice(0, 40) }),
      });
      const j = r.ok ? await r.json() : { files: {} };
      for (const p of need) _fileStat.set(p, { at: now, info: (j.files || {})[p] || null });
    } catch (_) { return {}; }
  }
  const out = {};
  for (const p of paths) { const c = _fileStat.get(p); if (c && c.info) out[p] = c.info; }
  return out;
}

function installFileLinks(pane) {
  const term = pane.term;
  if (!term || !term.registerLinkProvider) return;
  term.registerLinkProvider({
    provideLinks(y, cb) {
      const line = term.buffer.active.getLine(y - 1);
      if (!line) return cb(undefined);
      const text = line.translateToString(true);
      const cands = fileCandidates(text).map((c) => ({ ...c, abs: resolvePanePath(pane, c.text) })).filter((c) => c.abs);
      if (!cands.length) return cb(undefined);
      statFiles(cands.map((c) => c.abs)).then((found) => {
        const links = cands.filter((c) => found[c.abs]).map((c) => ({
          range: { start: { x: c.start + 1, y }, end: { x: c.end, y } },
          text: c.text,
          decorations: { underline: true, pointerCursor: true },
          activate: (e) => { if (linkClickOk(e)) openFileViewer(found[c.abs]); },
          hover: () => { if (!IS_TOUCH) pane.host.title = (IS_MAC ? "⌘" : "Ctrl") + "+click to open the file"; },
          leave: () => { pane.host.title = ""; },
        }));
        cb(links.length ? links : undefined);
      });
    },
  });
}

function fileAtPoint(pane, x, y) {
  const hit = lineAtPoint(pane, x, y);
  if (!hit) return null;
  const cands = fileCandidates(hit.text);
  const under = cands.find((c) => hit.offset >= c.start && hit.offset < c.end);
  return under ? under.text : null;
}

async function openFileByName(pane, name) {
  const abs = resolvePanePath(pane, name);
  if (!abs) { pane.flashStatus("No directory known for this pane"); return; }
  const found = await statFiles([abs]);
  if (!found[abs]) { pane.flashStatus("No such file: " + name); return; }
  openFileViewer(found[abs]);
}

function fmtBytes(n) {
  if (n < 1024) return n + " B";
  if (n < 1048576) return (n / 1024).toFixed(1) + " KB";
  return (n / 1048576).toFixed(1) + " MB";
}

// Saving a file must never navigate: in the iOS app and the home-screen app a
// download link opens the file in place of the terminal, with no way back. So
// the bytes are fetched here, then handed to the share sheet (phone: Save to
// Files, AirDrop…) or saved from a blob URL (desktop).
const FILE_PREFETCH_MAX = 25 * 1024 * 1024;

function copyFileText(text) {
  if (IS_NATIVE) nativePost({ type: "copy", text });
  else copyText(text);
}

function openFileViewer(info) {
  const root = document.getElementById("modal-root") || (() => {
    const d = document.createElement("div"); d.id = "modal-root"; document.body.appendChild(d); return d;
  })();
  root.innerHTML = "";
  const src = "/api/file?path=" + encodeURIComponent(info.path);
  const name = info.path.split("/").pop();
  const share = (IS_TOUCH || IS_NATIVE) && typeof navigator.share === "function";
  const copyable = info.kind === "text" || info.kind === "image";
  const bg = document.createElement("div");
  bg.className = "modal-bg";
  const card = document.createElement("div");
  card.className = "modal-card modal-card-wide file-viewer";
  card.innerHTML =
    '<h2 class="fv-name"></h2><div class="modal-sub fv-path"></div><div class="fv-body"></div>' +
    '<div class="modal-actions fv-actions">' +
      (copyable ? '<button class="modal-btn ghost" data-act="copy">' + icon("copy", 14) + " Copy</button>" : "") +
      '<button class="modal-btn ghost" data-act="copy-path">' + icon("link", 14) + " Copy path</button>" +
      '<button class="modal-btn ghost" data-act="save">' + icon("download", 14) + (share ? " Share" : " Download") + "</button>" +
      '<button class="modal-btn" data-act="close">Close</button>' +
    "</div>";
  card.querySelector(".fv-name").textContent = name;
  card.querySelector(".fv-path").textContent = info.path + " · " + fmtBytes(info.size);
  const body = card.querySelector(".fv-body");
  const status = (msg) => {
    let el = card.querySelector(".fv-status");
    if (!el) { el = document.createElement("div"); el.className = "fv-status"; card.querySelector(".fv-actions").before(el); }
    el.textContent = msg;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.textContent = ""; }, 3000);
  };

  // The whole file, fetched once up front (when small enough) so that Share
  // runs inside the tap: iOS refuses navigator.share() after an await.
  let blob = null, blobP = null;
  const getBlob = () => blobP || (blobP = fetch(src, { credentials: "include" })
    .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.blob(); })
    .then((b) => (blob = b)));
  if (info.size <= FILE_PREFETCH_MAX) getBlob().catch(() => {});

  if (info.kind === "image") {
    const img = document.createElement("img"); img.src = src; img.alt = name; body.appendChild(img);
  } else if (info.kind === "video" || info.kind === "audio") {
    const m = document.createElement(info.kind); m.src = src; m.controls = true; m.playsInline = true; body.appendChild(m);
  } else if (info.kind === "pdf") {
    const f = document.createElement("iframe"); f.src = src; f.title = name; f.className = "fv-pdf"; body.appendChild(f);
  } else if (info.kind === "text") {
    const pre = document.createElement("pre");
    pre.textContent = "Loading…";
    body.appendChild(pre);
    const LIMIT = 512 * 1024;
    fetch(src, { credentials: "include", headers: { Range: "bytes=0-" + (LIMIT - 1) } })
      .then((r) => r.text())
      .then((t) => { pre.textContent = t + (info.size > LIMIT ? "\n\n[… " + fmtBytes(info.size - LIMIT) + " more — save it to see it all]" : ""); })
      .catch((e) => { pre.textContent = "Could not read it: " + e.message; });
  } else {
    const p = document.createElement("div"); p.className = "empty"; p.textContent = "Binary file — save it to open it."; body.appendChild(p);
  }
  bg.appendChild(card);
  root.appendChild(bg);

  const save = async () => {
    try {
      const b = blob || await getBlob();
      const file = new File([b], name, { type: b.type || "application/octet-stream" });
      if (share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        try { await navigator.share({ files: [file] }); return; }
        catch (e) {
          if (e && e.name === "AbortError") return;                       // closed the sheet
          if (e && e.name === "NotAllowedError") { status("Tap Share again"); return; }
        }
      }
      const u = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = u; a.download = name; a.style.display = "none";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 60000);
      status("Saved " + name);
    } catch (e) {
      status("Could not save: " + (e && e.message || e));
    }
  };
  const copy = async () => {
    try {
      if (info.kind === "image" && navigator.clipboard && window.ClipboardItem && !IS_NATIVE) {
        // Safari wants the item handed over in the tap, as a promise.
        const type = (blob && blob.type) || info.type;
        await navigator.clipboard.write([new ClipboardItem({ [type]: blob ? blob : getBlob() })]);
        status("Image copied");
        return;
      }
      if (info.kind === "image") { copyFileText(info.path); status("Path copied (images can't be copied here)"); return; }
      const b = blob || await getBlob();
      const text = await b.text();
      copyFileText(text);
      status("Copied · " + text.length + " characters");
    } catch (e) {
      copyFileText(info.path);
      status("Copied the path instead");
    }
  };

  const close = () => { root.innerHTML = ""; document.removeEventListener("keydown", esc, true); refocusTerminal(); };
  const esc = (e) => { if (e.key === "Escape") close(); };
  card.querySelector('[data-act="close"]').addEventListener("click", close);
  card.querySelector('[data-act="save"]').addEventListener("click", save);
  card.querySelector('[data-act="copy-path"]').addEventListener("click", () => { copyFileText(info.path); status("Path copied"); });
  const cp = card.querySelector('[data-act="copy"]');
  if (cp) cp.addEventListener("click", copy);
  bg.addEventListener("click", (e) => { if (e.target === bg) close(); });
  document.addEventListener("keydown", esc, true);
}

// Whole scrollback as plain text, soft-wrapped rows joined.
function bufferText(term, maxLines) {
  const buf = term.buffer.active;
  const out = [];
  let cur = "";
  const from = Math.max(0, buf.length - (maxLines || 5000));
  for (let i = from; i < buf.length; i++) {
    const l = buf.getLine(i);
    if (!l) continue;
    if (!l.isWrapped && i > from) { out.push(cur.replace(/\s+$/, "")); cur = ""; }
    cur += l.translateToString(false);
  }
  out.push(cur.replace(/\s+$/, ""));
  while (out.length && !out[out.length - 1]) out.pop();
  return out.join("\n");
}

// "Seleccionar texto": the terminal's text in a real DOM element, so iOS gives
// its own selection handles, magnifier and Copy callout. URLs become links.
function openTextSelect(pane) {
  if (!pane || !pane.term) return;
  const text = bufferText(pane.term, 3000);
  const overlay = document.createElement("div");
  overlay.className = "text-select";
  overlay.innerHTML =
    '<div class="text-select-bar">' +
      '<span>Long-press to select</span>' +
      '<button type="button" data-act="all">' + icon("copy") + 'Copy all</button>' +
      '<button type="button" data-act="close">' + icon("x") + 'Close</button>' +
    '</div><pre class="text-select-body"></pre>';
  const pre = overlay.querySelector("pre");
  let last = 0;
  for (const m of text.matchAll(URL_RE)) {
    const u = trimUrl(m[0]);
    pre.appendChild(document.createTextNode(text.slice(last, m.index)));
    const a = document.createElement("a");
    a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = u;
    pre.appendChild(a);
    last = m.index + u.length;
  }
  pre.appendChild(document.createTextNode(text.slice(last)));
  pre.style.fontFamily = (pane.term.options && pane.term.options.fontFamily) || "";
  document.body.appendChild(overlay);
  pre.scrollTop = pre.scrollHeight;   // the newest output is what you want
  const close = () => { overlay.remove(); try { pane.term.focus(); } catch (_) {} };
  overlay.querySelector('[data-act="close"]').addEventListener("click", close);
  overlay.querySelector('[data-act="all"]').addEventListener("click", () => {
    const s = window.getSelection && String(window.getSelection());
    const t = s && pre.contains(window.getSelection().anchorNode) ? s : text;
    copyText(t);
    pane.flashStatus(`Copied · ${t.length} characters`);
    close();
  });
}

function openContextMenu(pane, x, y) {
  closeContextMenu();
  setActive(pane);
  const sel = pane.term && pane.term.getSelection ? pane.term.getSelection() : "";
  const url = urlAtPoint(pane, x, y);
  const filePath = url ? null : fileAtPoint(pane, x, y);
  const items = [];
  if (url) items.push(["open-link", "link", "Open link"], ["copy-link", "copy", "Copy link"]);
  if (filePath) items.push(["open-file", "file", "Open file"]);
  if (sel) items.push(["copy", "copy", "Copy"]);
  if (!IS_NATIVE || IS_TOUCH) items.push(["select", "copy", "Select text"]);
  items.push(["paste", "clipboard", "Paste"]);
  if (IS_NATIVE) items.push(["paste-image", "image", "Paste image"]);
  items.push(["find", "search", "Find"]);
  items.push(["clear", "x", "Clear"]);

  const menu = document.createElement("div");
  menu.id = "wt-ctx";
  menu.className = "ctx-menu";
  menu.innerHTML = items.map(([act, ic, label]) =>
    '<button type="button" data-act="' + act + '">' + icon(ic) + "<span>" + label + "</span></button>").join("");
  document.body.appendChild(menu);
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.max(6, Math.min(x, innerWidth - r.width - 6)) + "px";
  menu.style.top = Math.max(6, Math.min(y, innerHeight - r.height - 6)) + "px";

  menu.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    closeContextMenu();
    if (act === "open-link") {
      openLink(url);
      return;
    } else if (act === "open-file") {
      openFileByName(pane, filePath);
      return;
    } else if (act === "copy-link") {
      if (IS_NATIVE) nativePost({ type: "copy", text: url });
      else copyText(url);
      pane.flashStatus("Link copied");
    } else if (act === "select") {
      openTextSelect(pane);
      return;   // don't refocus the terminal: the keyboard would cover the text
    } else if (act === "copy") {
      const text = tidySelection(sel);
      if (IS_NATIVE) nativePost({ type: "copy", text });
      else copyText(text);
      pane.flashStatus(`Copied · ${text.length} characters`);
    } else if (act === "paste") {
      if (IS_NATIVE) nativePost({ type: "paste", image: false });
      else if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(pasteIntoActive).catch(() => {});
    } else if (act === "paste-image") {
      nativePost({ type: "paste", image: true });
    } else if (act === "find") {
      pane.openSearch();
    } else if (act === "clear") {
      try { pane.term.clear(); } catch (_) {}
    }
    try { pane.term.focus(); } catch (_) {}
  });
  setTimeout(() => {
    const away = (e) => { if (!menu.contains(e.target)) { closeContextMenu(); document.removeEventListener("pointerdown", away, true); } };
    document.addEventListener("pointerdown", away, true);
  }, 0);
}

function installContextMenu(pane) {
  const touch = window.matchMedia(TOUCH_MQ).matches;
  if (!IS_NATIVE && !touch) return;
  pane.host.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    openContextMenu(pane, e.clientX, e.clientY);
  });
  // Long-press: finger held ~550ms without moving.
  let timer = null, from = null;
  const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
  pane.host.addEventListener("touchstart", (e) => {
    const t = e.touches && e.touches.length === 1 ? e.touches[0] : null;
    cancel();
    if (!t) return;
    from = { x: t.clientX, y: t.clientY };
    timer = setTimeout(() => { timer = null; openContextMenu(pane, from.x, from.y); }, 550);
  }, { passive: true });
  pane.host.addEventListener("touchmove", (e) => {
    const t = e.touches && e.touches[0];
    if (from && t && Math.abs(t.clientX - from.x) + Math.abs(t.clientY - from.y) > 10) cancel();
  }, { passive: true });
  pane.host.addEventListener("touchend", cancel, { passive: true });
  pane.host.addEventListener("touchcancel", cancel, { passive: true });
}

(async function main() {
  ensureWorkspaceId();
  nativePost({ type: "workspace", id: WORKSPACE_ID });
  // Before any terminal exists, so the first pane is constructed with the right
  // palette and font instead of being built wrong and repainted.
  loadPrefs();
  if (pendingThemeId) { await loadAllThemes(); loadPrefs(); }
  applyUiTheme();
  applyFontSettings();
  loadBgSettings();
  applyBgSettings();
  fetchCurrentUser();
  await setupRenderer();

  // Server is authoritative for cross-device continuity. Cache is a fast
  // fallback if the network is slow or the server is restarting.
  let stored = await fetchWorkspaceFromServer();
  if (!stored) stored = loadWorkspaceFromCache();

  if (stored && Array.isArray(stored.tabs) && stored.tabs.length > 0) {
    try {
      if (typeof stored.nextTabId === "number") nextTabId = stored.nextTabId;
      if (Array.isArray(stored.groups)) {
        for (const g of stored.groups) {
          if (!g || typeof g.id !== "number") continue;
          groups.push({
            id: g.id,
            name: typeof g.name === "string" ? g.name.slice(0, 60) : "",
            color: GROUP_COLORS.some((c) => c.id === g.color) ? g.color : "blue",
            collapsed: !!g.collapsed,
          });
          if (g.id >= nextGroupId) nextGroupId = g.id + 1;
        }
      }
      if (typeof stored.nextGroupId === "number" && stored.nextGroupId > nextGroupId) nextGroupId = stored.nextGroupId;
      for (const t of stored.tabs) {
        const layoutRoot = deserializeLayout(t.layout);
        if (!layoutRoot) continue;
        layoutRoot.parent = null;
        const tab = createTab({ id: t.id, name: t.name, custom: t.custom, layoutRoot });
        if (typeof t.groupId === "number" && groupById(t.groupId)) tab.groupId = t.groupId;
      }
      normalizeGroups();
      if (tabs.length === 0) bootFresh();
      else activateTab(stored.activeTabId && tabs.find(t => t.id === stored.activeTabId) ? stored.activeTabId : tabs[0].id);
    } catch (e) {
      console.warn("[web-terminal] workspace restore failed:", e);
      bootFresh();
    }
  } else {
    bootFresh();
  }

  // The Mac app's web view can deliver one click on this button twice; a
  // second "new tab" within half a second is that echo, not the user.
  let lastNewTab = 0;
  document.getElementById("tab-add").addEventListener("click", () => {
    const now = Date.now();
    if (now - lastNewTab < 500) return;
    lastNewTab = now;
    const tab = createTab();
    activateTab(tab.id);
  });
  initTabSwitch();
  initSessionLinks();
  initSizeClaim();

  installEchoClickGuard();
  installTabBarDelegates();
  installShortcuts();
  installMenu();
  installViewportFit();
  installServiceWorker();
  installZen();
  installKeyBar();
  installHwKeyboardWatch();
  installSingleFocusable();
  window.__WT_BOOTED__ = true;   // read by the boot error reporter in app.html
})();

// ---------------------------------------------------------------------------
// Floating hamburger menu
// ---------------------------------------------------------------------------
// The Mac app's web view (Catalyst) sometimes delivers one click twice: two
// tabs from one "+", a menu that opens and closes at once, two rename
// dialogs, two splits. Drop a click that repeats the previous one at the same
// spot within 400 ms without being a double click (a real second click has
// detail 2; the echo repeats detail 1). Native apps only: a browser never does
// this, and fast taps there must all count. The key bar uses pointerdown, so
// repeated arrow taps are not affected.
function installEchoClickGuard() {
  if (!IS_NATIVE) return;
  const last = { click: null, dblclick: null };
  const guard = (e) => {
    if (!e.isTrusted) return;
    const now = performance.now();
    const prev = last[e.type];
    last[e.type] = { t: now, x: e.clientX, y: e.clientY, detail: e.detail };
    if (prev && now - prev.t < 400 && Math.abs(prev.x - e.clientX) < 3 && Math.abs(prev.y - e.clientY) < 3 &&
        (e.type === "dblclick" || e.detail <= prev.detail)) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  };
  window.addEventListener("click", guard, true);
  window.addEventListener("dblclick", guard, true);
}

function installMenu() {
  const fab = document.getElementById("menu-fab");
  if (!fab) return;
  fab.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });
}

let _menuOpenedAt = 0;
function toggleMenu() {
  const root = document.getElementById("menu-root");
  const fab = document.getElementById("menu-fab");
  if (root.firstChild) {
    // One click delivered twice (Mac app) opened the menu and closed it at
    // once. Only a close that lands right after the open is that echo; closing
    // and reopening quickly is the user and must work.
    if (Date.now() - _menuOpenedAt < 350) return;
    closeMenu();
    return;
  }
  _menuOpenedAt = Date.now();
  fab.classList.add("open");
  // iPad and iPhone keyboards use ⌘ too. iPadOS Safari reports "MacIntel" so it
  // already matched, but a device reporting "iPad" would have been told Ctrl.
  const isMac = /Mac|iPad|iPhone|iPod/i.test(navigator.platform || "");
  const mod = isMac ? "⌘" : "Ctrl";
  const pop = document.createElement("div");
  pop.className = "menu-popover";
  pop.innerHTML =
    '<button data-act="new-tab">' + icon("plus") + 'New tab</button>' +
    '<button data-act="new-window">' + icon("window") + 'New window (fresh workspace)</button>' +
    '<button data-act="open-existing">' + icon("history") + 'Open existing session…</button>' +
    '<button data-act="refresh">' + icon("refresh") + 'Refresh</button>' +
    '<button data-act="appearance">' + icon("palette") + 'Appearance…' +
      '<span class="kbd">' + escapeHtml(currentTheme().name) + '</span></button>' +
    // One-tap toggle kept alongside the picker: switching to e-ink is the thing
    // people do outdoors, and hunting for it in a 46-row grid every time is a
    // worse answer than a button.
    '<button data-act="eink-toggle">' + (isEink() ? icon("moon") + "Back to dark" : icon("page") + "E-ink mode") + '</button>' +
    '<button data-act="zen">' + icon(zenMode ? "minimize" : "maximize") + (zenMode ? "Show bars" : "Zen mode (hide bars)") +
      '<span class="kbd">' + mod + '+Shift+Z</span></button>' +
    '<button data-act="background">' + icon("image") + 'Background…</button>' +
    '<button data-act="rename-tab">' + icon("pencil") + 'Rename current tab</button>' +
    '<button data-act="close-tab" class="danger">' + icon("x") + 'Close current tab</button>' +
    '<div class="sep"></div>' +
    '<button data-act="split-h">' + icon("splitRight") + 'Split right<span class="kbd">'+mod+'+D</span></button>' +
    '<button data-act="split-v">' + icon("splitDown") + 'Split down<span class="kbd">'+mod+'+Shift+D</span></button>' +
    '<button data-act="export-html">' + icon("download") + 'Export pane as HTML</button>' +
    '<button data-act="close-pane" class="danger">' + icon("x") + 'Close active pane</button>' +
    '<div class="sep"></div>' +
    '<button data-act="palette">' + icon("command") + 'Commands…<span class="kbd">' + (IS_MAC ? "⌘P" : "Ctrl+Shift+P") + '</span></button>' +
    (pushSupported()
      ? '<button data-act="push-toggle">' + icon("bell") + (pushIsOn() ? "Disable push notifications" : "Enable push notifications") + '</button>'
      : IS_IOS && !IS_NATIVE
        ? '<button data-act="push-howto">' + icon("bell") + 'Push notifications…</button>'
        : !IS_NATIVE && "Notification" in window && Notification.permission === "default"
          ? '<button data-act="notify-on">' + icon("bell") + 'Enable notifications</button>' : "") +
    '<button data-act="copy-url">' + icon("link") + 'Copy workspace URL</button>' +
    '<div class="meta"><span>Workspace</span><span class="v" title="' + WORKSPACE_ID + '">' + WORKSPACE_ID.slice(0, 8) + '…</span></div>' +
    '<div class="meta"><span>Latency</span><span class="v">' + latencyLabel() + '</span></div>' +
    '<div class="meta"><span>Renderer</span><span class="v">' + RENDERER + '</span></div>' +
    (CURRENT_USER ? '<div class="meta"><span>Signed in</span><span class="v" title="' + escapeHtml(CURRENT_USER) + '">' + escapeHtml(CURRENT_USER) + '</span></div>' : "") +
    '<div class="sep"></div>' +
    '<button data-act="logout" class="danger">' + icon("logout") + 'Sign out</button>';
  root.appendChild(pop);
  // Open under the button, whatever the tab bar's height (safe area, Mac title
  // bar, full screen), and scroll instead of running off a short window.
  const fr = fab.getBoundingClientRect();
  const top = Math.round(fr.bottom + 4);
  pop.style.top = top + "px";
  pop.style.maxHeight = Math.max(160, window.innerHeight - top - 8) + "px";

  pop.querySelectorAll("button[data-act]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const act = btn.getAttribute("data-act");
      closeMenu();
      if (act === "appearance") openAppearanceModal();
      else if (act === "zen") setZen(!zenMode);
      // Reloads the page only: the shells live in the pty-host, so every tab
      // reattaches to the same session on the way back.
      else if (act === "refresh") location.reload();
      // Leaving e-ink returns you to whatever you had before it, not to a
      // hardcoded default — otherwise a quick trip outdoors wipes your theme.
      else if (act === "eink-toggle") setUiTheme(isEink() ? (preEinkThemeId || "wt-dark") : "eink");
      else if (act === "split-h" && activePane) splitPane(activePane, "row");
      else if (act === "split-v" && activePane) splitPane(activePane, "col");
      else if (act === "close-pane" && activePane) closePane(activePane);
      else if (act === "export-html" && activePane) activePane.exportHtml();
      else if (act === "new-tab") {
        const tab = createTab();
        activateTab(tab.id);
      } else if (act === "new-window") {
        // Open a fresh workspace in a new browser window/tab.
        window.open(location.pathname, "_blank");
      } else if (act === "open-existing") {
        openExistingSessionModal();
      } else if (act === "background") {
        openBackgroundModal();
      } else if (act === "close-tab") {
        if (activeTabId != null) closeTab(activeTabId);
      } else if (act === "rename-tab") {
        if (activeTabId != null) openRenameEditor(activeTabId);
      } else if (act === "palette") {
        openPalette();
      } else if (act === "notify-on") {
        try { Notification.requestPermission(); } catch (_) {}
      } else if (act === "push-toggle") {
        (pushIsOn() ? disablePush() : enablePush()).catch((err) => showToast("Push: " + (err && err.message || err)));
      } else if (act === "push-howto") {
        showToast("On iPhone/iPad, push notifications only work from the Home Screen app: " +
          "Share → Add to Home Screen, open it from there and come back to this menu.");
      } else if (act === "copy-url") {
        // Same single mechanism as the terminal selection: writeText() is
        // denied in Chrome/Brave here, so this button used to do nothing.
        copyToClipboard(location.href);
      } else if (act === "logout") {
        const f = document.createElement("form");
        f.method = "post"; f.action = "/logout"; f.style.display = "none";
        document.body.appendChild(f); f.submit();
      }
    });
  });

  // Close on outside click / Escape. Registered at once, not on a timer, so an
  // Esc right after opening is not lost; the click that opened the menu has
  // already passed the document's capture phase, so it cannot close it.
  document.addEventListener("click", outsideClose, true);
  document.addEventListener("keydown", escClose, true);
}

function outsideClose(ev) {
  const root = document.getElementById("menu-root");
  const fab = document.getElementById("menu-fab");
  if (!root || !root.firstChild) return;
  if (root.contains(ev.target) || (fab && fab.contains(ev.target))) return;
  closeMenu();
}
function escClose(ev) { if (ev.key === "Escape") closeMenu(); }

// ---------------------------------------------------------------------------
// "Open existing session…" modal
// ---------------------------------------------------------------------------
async function openExistingSessionModal(opts) {
  const start = !!(opts && opts.start);
  let list = opts && opts.list;
  if (!list) {
    let payload;
    try {
      const r = await fetch("/api/sessions", { credentials: "include" });
      payload = await r.json();
    } catch (e) {
      alert("Failed to fetch sessions: " + e.message);
      return;
    }
    list = (payload && payload.sessions) || [];
  }
  // Sessions already attached elsewhere (e.g. another tab/device) are still
  // attachable — joining them shares the shell with that device; nobody is disconnected.
  const ownIds = new Set();
  forEachPane(getLayoutRoot(), (p) => p.sessionId && ownIds.add(p.sessionId));
  // Also consider the other tabs' panes
  for (const t of tabs) forEachPane(t.layoutRoot, (p) => p.sessionId && ownIds.add(p.sessionId));

  const root = document.getElementById("modal-root") || (() => {
    const d = document.createElement("div"); d.id = "modal-root"; document.body.appendChild(d); return d;
  })();
  root.innerHTML = "";

  const overlay = document.createElement("div");
  overlay.className = "modal-bg";

  const card = document.createElement("div");
  card.className = "modal-card" + (start ? " start-card" : "");
  card.innerHTML = start
    ? '<h2>Open a terminal</h2>' +
      '<div class="modal-sub">' + list.length + (list.length === 1 ? " shell is" : " shells are") + ' still running. Pick one to continue, or start a new one.</div>' +
      '<div class="sess-list" id="sess-list"></div>' +
      '<div class="modal-actions">' +
        (list.length > 1 ? '<button class="modal-btn ghost" data-act="all">Open all</button>' : "") +
        '<button class="modal-btn" data-act="new">' + icon("plus", 14) + ' New terminal</button></div>'
    : '<h2>Open existing session</h2>' +
      '<div class="modal-sub">PTYs alive on the server right now (' + list.length + ' total)</div>' +
      '<div class="sess-list" id="sess-list"></div>' +
      '<div class="modal-actions"><button class="modal-btn ghost" data-act="cancel">Cancel</button></div>';
  overlay.appendChild(card);
  root.appendChild(overlay);

  const sessList = card.querySelector("#sess-list");
  if (list.length === 0) {
    sessList.innerHTML = '<div class="empty">No sessions on the server.</div>';
  } else {
    for (const s of list) {
      // A div with a button role: it holds its own ✕ button, and a button
      // inside a button is not valid HTML.
      const row = document.createElement("div");
      row.className = "sess-row";
      row.dataset.sid = s.id;
      row.setAttribute("role", "button");
      row.tabIndex = 0;
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === row) row.click(); });
      const ageS = Math.max(0, Math.round((Date.now() - s.lastDataAt) / 1000));
      const tag = ownIds.has(s.id) ? '<span class="sess-tag own">in this workspace</span>'
        : s.attached ? '<span class="sess-tag attached">attached elsewhere</span>'
        : '<span class="sess-tag idle">idle</span>';
      const label = s.tabName || ("session " + s.id.slice(0, 6));
      row.innerHTML =
        '<span class="sess-id">' + escapeHtml(label) + '</span>' +
        '<span class="sess-info">' + (s.process ? escapeHtml(s.process) + ' · ' : '') +
          s.id.slice(0, 6) + ' · ' + s.cols + '×' + s.rows +
          ' · ' + fmtAge(ageS) + ' ago</span>' +
        tag;
      // ✕: end the shell for good (two taps, like closing a tab). A session
      // open in this workspace is closed through its pane, so the tab goes too.
      const kill = document.createElement("button");
      kill.type = "button";
      kill.className = "sess-kill";
      kill.title = "Close this session (tap twice)";
      kill.setAttribute("aria-label", "Close session");
      kill.innerHTML = icon("x", 14);
      kill.addEventListener("click", async (e) => {
        e.stopPropagation();
        if (!confirmCloseTap(kill)) return;
        let pane = null;
        for (const t of tabs) forEachPane(t.layoutRoot, (p) => { if (p.sessionId === s.id) pane = p; });
        if (pane) {
          closeExitedPane(pane);
        } else {
          try {
            const r = await fetch("/api/sessions/" + encodeURIComponent(s.id), {
              method: "DELETE", credentials: "include", headers: { "X-WT-Action": "1" },
            });
            if (!r.ok && r.status !== 404) throw new Error("HTTP " + r.status);
          } catch (err) {
            kill.title = "Could not close: " + err.message;
            return;
          }
        }
        row.remove();
        // Start screen with every shell closed: nothing left to pick.
        if (start && !sessList.querySelector(".sess-row")) { closeModal(); newTerminalTab(); }
      });
      row.appendChild(kill);
      row.addEventListener("click", () => {
        closeModal();
        // Add a new tab in this workspace pointing at the chosen session id.
        const pane = new Pane(s.id);
        const tab = createTab({ name: s.tabName || ("session " + s.id.slice(0, 6)), custom: !!s.tabName, layoutRoot: pane });
        activateTab(tab.id);
      });
      sessList.appendChild(row);
    }
  }

  const closeModal = () => { root.innerHTML = ""; document.removeEventListener("keydown", onEsc, true); };
  if (start) {
    // No tabs behind it: the start screen only goes away by choosing.
    const openSession = (x) => {
      const pane = new Pane(x.id);
      return createTab({ name: x.tabName || ("session " + x.id.slice(0, 6)), custom: !!x.tabName, layoutRoot: pane });
    };
    card.querySelector('[data-act="new"]').addEventListener("click", () => { closeModal(); newTerminalTab(); });
    const all = card.querySelector('[data-act="all"]');
    if (all) all.addEventListener("click", () => {
      closeModal();
      const ids = new Set([...sessList.querySelectorAll(".sess-row")].map((r) => r.dataset.sid));
      let first = null;
      for (const x of list) if (ids.has(x.id)) { const t = openSession(x); if (!first) first = t; }
      if (first) activateTab(first.id); else newTerminalTab();
    });
    return;
  }
  function onEsc(ev) { if (ev.key === "Escape") closeModal(); }
  card.querySelector('button[data-act="cancel"]').addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", onEsc, true);
}

function fmtAge(s) {
  if (s < 60) return s + "s";
  if (s < 3600) return Math.round(s/60) + "m";
  if (s < 86400) return Math.round(s/3600) + "h";
  return Math.round(s/86400) + "d";
}

// ---------------------------------------------------------------------------
// "Appearance…" modal — Gogh theme picker + font
// ---------------------------------------------------------------------------
// Colours and typography sit in one dialog because that is how people think
// about "how my terminal looks", but they are two independent settings: a Gogh
// theme cannot change the font, and changing the font leaves the palette alone.
function openAppearanceModal() {
  const root = document.getElementById("modal-root") || (() => {
    const d = document.createElement("div"); d.id = "modal-root"; document.body.appendChild(d); return d;
  })();
  root.innerHTML = "";

  const overlay = document.createElement("div");
  overlay.className = "modal-bg";

  const card = document.createElement("div");
  card.className = "modal-card modal-card-wide";

  const fontOpts = FONT_STACKS.map((f) =>
    '<option value="' + f.id + '"' + (f.id === prefs.fontFamily ? " selected" : "") + '>' +
    escapeHtml(f.name) + (fontIsAvailable(f) ? "" : " — not installed") + "</option>").join("");

  card.innerHTML =
    '<h2>Appearance</h2>' +
    '<div class="modal-sub">Palettes from the Gogh catalog — colours only. The font is a separate setting; a theme never changes it.</div>' +
    '<div class="bg-grid">' +
      '<label class="bg-row"><span>Font</span>' +
        '<select class="ap-select" id="ap-font">' + fontOpts + '</select>' +
        '<span class="bg-val"></span></label>' +
      '<label class="bg-row"><span>Size</span>' +
        '<input type="range" id="ap-size" min="' + FONT_SIZE_MIN + '" max="' + FONT_SIZE_MAX +
          '" step="1" value="' + prefs.fontSize + '" />' +
        '<span class="bg-val" id="ap-size-v">' + prefs.fontSize + 'px</span></label>' +
    '</div>' +
    '<div class="ap-bar">' +
      '<input type="search" class="ap-search" id="ap-q" placeholder="Search ' + THEMES.length + ' themes…" autocomplete="off" />' +
      '<div class="ap-chips" id="ap-chips">' +
        '<button class="ap-chip on" data-variant="all">All</button>' +
        '<button class="ap-chip" data-variant="dark">Dark</button>' +
        '<button class="ap-chip" data-variant="light">Light</button>' +
      '</div>' +
    '</div>' +
    '<div class="ap-grid" id="ap-grid"></div>' +
    '<div class="modal-actions">' +
      '<button class="modal-btn ghost" data-act="reset">Reset</button>' +
      '<button class="modal-btn" data-act="done">Done</button>' +
    '</div>';

  overlay.appendChild(card);
  root.appendChild(overlay);

  const grid = card.querySelector("#ap-grid");
  const search = card.querySelector("#ap-q");
  const chips = card.querySelector("#ap-chips");
  let variantFilter = "all";

  function renderGrid() {
    const q = search.value.trim().toLowerCase();
    const list = THEMES.filter((t) => {
      if (variantFilter !== "all" && t.variant !== variantFilter) return false;
      if (!q) return true;
      return (t.name + " " + (t.author || "")).toLowerCase().includes(q);
    });
    if (!list.length) {
      grid.innerHTML = '<div class="empty">No theme matches “' + escapeHtml(search.value) + '”.</div>';
      return;
    }
    grid.innerHTML = list.map((t) => {
      // Slots 1-6 plus their bright twins: enough to tell two palettes apart at
      // a glance without turning the card into a stripe of 16 near-identical dots.
      const dots = [1, 2, 3, 4, 5, 6, 9, 11, 12, 13]
        .map((i) => '<i style="background:' + safeHex(t.ansi[i]) + '"></i>').join("");
      return '<button class="ap-theme' + (t.id === prefs.themeId ? " on" : "") +
        (t.builtin ? " badged" : "") + '" data-id="' + t.id + '" ' +
        'style="background:' + safeHex(t.bg) + ';color:' + safeHex(t.fg) + '" ' +
        'title="' + escapeHtml(t.author || t.name) + '">' +
        '<span class="ap-theme-top"><span class="ap-aa">Aa</span><span class="ap-dots">' + dots + '</span></span>' +
        '<span class="ap-theme-name">' + escapeHtml(t.name) + '</span>' +
        (t.builtin ? '<span class="ap-badge">built-in</span>' : "") +
        '</button>';
    }).join("");
  }
  renderGrid();
  loadAllThemes().then((n) => {
    if (!card.isConnected) return;
    search.placeholder = "Search " + n + " themes…";
    renderGrid();
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button.ap-theme");
    if (!btn) return;
    setUiTheme(btn.getAttribute("data-id"));
    grid.querySelectorAll(".ap-theme.on").forEach((el) => el.classList.remove("on"));
    btn.classList.add("on");
  });

  search.addEventListener("input", renderGrid);
  chips.addEventListener("click", (e) => {
    const chip = e.target.closest("button.ap-chip");
    if (!chip) return;
    variantFilter = chip.getAttribute("data-variant");
    chips.querySelectorAll(".ap-chip").forEach((c) => c.classList.toggle("on", c === chip));
    renderGrid();
  });

  card.querySelector("#ap-font").addEventListener("change", (e) => setFont({ fontFamily: e.target.value }));
  const size = card.querySelector("#ap-size");
  const sizeVal = card.querySelector("#ap-size-v");
  size.addEventListener("input", () => {
    sizeVal.textContent = size.value + "px";
    setFont({ fontSize: Number(size.value) });
  });

  const closeModal = () => { root.innerHTML = ""; document.removeEventListener("keydown", onEsc, true); };
  function onEsc(ev) { if (ev.key === "Escape") closeModal(); }
  card.querySelector('button[data-act="done"]').addEventListener("click", closeModal);
  card.querySelector('button[data-act="reset"]').addEventListener("click", () => {
    setUiTheme(DEFAULT_PREFS.themeId);
    setFont({ fontFamily: DEFAULT_PREFS.fontFamily, fontSize: DEFAULT_PREFS.fontSize });
    closeModal();
    openAppearanceModal();
  });
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", onEsc, true);
}

// Palettes are vendored at build time and validated there, but they arrive over
// the network — so anything interpolated into a style attribute is re-checked
// here rather than trusted twice.
function safeHex(c) {
  return /^#[0-9a-fA-F]{6}$/.test(String(c || "")) ? c : "transparent";
}
function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// ---------------------------------------------------------------------------
// "Background…" modal — opacity slider + drag-drop image
// ---------------------------------------------------------------------------
function openBackgroundModal() {
  const root = document.getElementById("modal-root") || (() => {
    const d = document.createElement("div"); d.id = "modal-root"; document.body.appendChild(d); return d;
  })();
  root.innerHTML = "";

  const overlay = document.createElement("div");
  overlay.className = "modal-bg";

  const card = document.createElement("div");
  card.className = "modal-card";
  card.innerHTML =
    '<h2>Background</h2>' +
    '<div class="modal-sub">Live preview as you drag the sliders.</div>' +
    '<div class="bg-grid">' +
      '<label class="bg-row"><span>Opacity</span>' +
        '<input type="range" id="bg-opacity" min="0.2" max="1" step="0.02" value="' + bgSettings.opacity + '" />' +
        '<span class="bg-val" id="bg-opacity-v">' + Math.round(bgSettings.opacity*100) + '%</span></label>' +
      '<label class="bg-row"><span>Image blur</span>' +
        '<input type="range" id="bg-blur" min="0" max="40" step="1" value="' + (bgSettings.blur||0) + '" />' +
        '<span class="bg-val" id="bg-blur-v">' + (bgSettings.blur||0) + 'px</span></label>' +
      '<label class="bg-row"><span>Image brightness</span>' +
        '<input type="range" id="bg-brightness" min="0.2" max="1.4" step="0.02" value="' + (bgSettings.brightness||1) + '" />' +
        '<span class="bg-val" id="bg-brightness-v">' + Math.round((bgSettings.brightness||1)*100) + '%</span></label>' +
    '</div>' +
    '<div class="bg-drop" id="bg-drop">' +
      '<div class="bg-thumb" id="bg-thumb"' + (bgSettings.image ? ' style="background-image:url(' + JSON.stringify(bgSettings.image) + ')"' : '') + '></div>' +
      '<div class="bg-drop-hint">' +
        '<strong>Drop an image here</strong>' +
        '<span>or click to choose. PNG / JPG / WEBP. Stored locally in this browser.</span>' +
        '<input type="file" id="bg-file" accept="image/*" hidden />' +
      '</div>' +
    '</div>' +
    '<div class="modal-actions">' +
      '<button class="modal-btn ghost" data-act="clear">Remove image</button>' +
      '<button class="modal-btn ghost" data-act="reset">Reset</button>' +
      '<button class="modal-btn" data-act="done">Done</button>' +
    '</div>';
  overlay.appendChild(card);
  root.appendChild(overlay);

  const $ = (id) => document.getElementById(id);
  const opacity = $("bg-opacity");
  const blur = $("bg-blur");
  const brightness = $("bg-brightness");
  const thumb = $("bg-thumb");

  opacity.addEventListener("input", () => {
    bgSettings.opacity = Number(opacity.value);
    $("bg-opacity-v").textContent = Math.round(bgSettings.opacity*100) + "%";
    saveBgSettings(); applyBgSettings();
  });
  blur.addEventListener("input", () => {
    bgSettings.blur = Number(blur.value);
    $("bg-blur-v").textContent = bgSettings.blur + "px";
    saveBgSettings(); applyBgSettings();
  });
  brightness.addEventListener("input", () => {
    bgSettings.brightness = Number(brightness.value);
    $("bg-brightness-v").textContent = Math.round(bgSettings.brightness*100) + "%";
    saveBgSettings(); applyBgSettings();
  });

  const drop = $("bg-drop");
  const fileInput = $("bg-file");
  drop.addEventListener("click", (e) => { if (e.target.tagName !== "BUTTON") fileInput.click(); });
  fileInput.addEventListener("change", () => readImage(fileInput.files && fileInput.files[0]));
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("dragover"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("dragover"));
  drop.addEventListener("drop", (e) => {
    e.preventDefault(); drop.classList.remove("dragover");
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) readImage(f);
  });

  function readImage(file) {
    if (!file || !/^image\//.test(file.type)) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Image too large (>5MB). Pick something smaller — it lives in localStorage.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      bgSettings.image = String(reader.result);
      thumb.style.backgroundImage = "url(" + JSON.stringify(bgSettings.image) + ")";
      saveBgSettings(); applyBgSettings();
    };
    reader.readAsDataURL(file);
  }

  card.querySelector('button[data-act="clear"]').addEventListener("click", () => {
    bgSettings.image = "";
    thumb.style.backgroundImage = "";
    saveBgSettings(); applyBgSettings();
  });
  card.querySelector('button[data-act="reset"]').addEventListener("click", () => {
    bgSettings.opacity = 1; bgSettings.image = ""; bgSettings.blur = 0; bgSettings.brightness = 1;
    opacity.value = 1; $("bg-opacity-v").textContent = "100%";
    blur.value = 0; $("bg-blur-v").textContent = "0px";
    brightness.value = 1; $("bg-brightness-v").textContent = "100%";
    thumb.style.backgroundImage = "";
    saveBgSettings(); applyBgSettings();
  });

  const close = () => { root.innerHTML = ""; document.removeEventListener("keydown", onEsc, true); };
  function onEsc(ev) { if (ev.key === "Escape") close(); }
  card.querySelector('button[data-act="done"]').addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", onEsc, true);
}
function closeMenu() {
  const root = document.getElementById("menu-root");
  const fab = document.getElementById("menu-fab");
  if (root) root.innerHTML = "";
  if (fab) fab.classList.remove("open");
  document.removeEventListener("click", outsideClose, true);
  document.removeEventListener("keydown", escClose, true);
}
