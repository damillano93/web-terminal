# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/), and the project uses
[Semantic Versioning](https://semver.org/) (MAJOR.MINOR.PATCH).

## [Unreleased]

### Security
- `ws` 8.23.2 / 7.5.15 (GHSA-37g9-w4hg-h9qr: memory exhaustion through
  unbounded automatic pong replies).
- Notification Yes / No: offered only while Claude Code is the foreground
  program, the token is invalidated by any keystroke and after 2 minutes, and
  re-checked against the foreground program when used.
- `/api/file` refuses cross-site and same-site requests (Sec-Fetch-Site) and
  foreign Origins, so another site cannot trigger a download of a local file.
- At most 8 pages per shell; notification URLs must be same-origin paths.

### Added
- On launch with nothing to restore, a start screen lists the shells still
  alive (open one, open all, or a new terminal) instead of starting a new one.
- Other devices on a shared shell are shown on its tab; a tab whose program
  asked for you (OSC 9 / 777) gets a pulsing amber dot until you type in it.
- Pinch to change the font size on a phone; tap / Cmd-click a path in the
  output to view or download the file; long-press a tab in the phone switcher
  to rename it; notifications open the tab they are about.

### Added
- The same session can be open on several devices at once: joining no longer
  disconnects the other one (close code 4001 is gone). Each device has its own
  flow control; the shell takes the size of the device that attached, typed or
  came to the front last.
- Phone tab switcher: under 600px wide the tab strip becomes one button with
  the current tab's name and a count; it opens a list to switch, open or close
  tabs (closing takes two taps), and a horizontal swipe on it steps tabs.

### Changed
- Theme, font and font size are per device (localStorage wins). The account's
  last choice only seeds a device that has none; snippets stay per account.

## [0.4.0] — 2026-11-20

### Added
- `scripts/install-mac-app.sh`: one line in Terminal installs the Mac app from
  the latest release without the Gatekeeper block a browser download gets.
  The release asset is now always named `Web-Terminal-mac.zip`.
- Shift+Enter (or Option+Enter) types a line break without submitting: it
  sends ESC CR, which Claude Code reads as a new line and zsh inserts as one.
- The touch key bar hides by itself when a physical keyboard is in use (an
  iPad with a Bluetooth keyboard and no trackpad), from the first key pressed
  on it, and comes back when the on-screen keyboard shows again. "Ocultar /
  Mostrar teclas" is also in the command palette, reachable in zen mode.
- With a physical keyboard on an iPad the terminal asks for no on-screen
  keyboard (`inputmode="none"`), which also removes the system's floating
  language / dictation pill and gives its strip back to the terminal. A touch
  lifts it so the on-screen keyboard can still come up.
- Tabs from the keyboard in any browser: Ctrl+Shift+←/→ for the previous /
  next tab, Ctrl+Shift+1…9 by position (9 is the last).
- Linux app (`linux/`, `scripts/linux-deb.sh`): a GTK + WebKitGTK window
  packaged as a `.deb` for Linux Mint, Ubuntu and Debian. Same bridge as the
  Mac app: native clipboard and image paste, notifications, links in the
  browser, the last workspace on relaunch, Ctrl+Shift+T/W/N/C/V.

### Changed
- Split shortcuts outside a Mac are Ctrl+Shift+D (right) and Ctrl+Shift+E
  (down). The palette now shows the real shortcuts on each platform.

### Fixed
- Ctrl+D reaches the shell again (EOF, closing it) on Linux and Windows and in
  a Mac browser: it used to split the pane instead.
- Memory: the WebGL glyph atlas grew without limit under truecolor output
  (Claude Code's animated colours), taking the page past 1 GB. Past a 32 MB
  atlas every pane now gets a fresh WebGL renderer, which frees it.
- Notifications (a long command finished, Claude Code asking for attention via
  OSC 9 / OSC 777) now also fire when the tab is the active one but its window
  is behind another app. WebKitGTK keeps `document.hidden` false there, so the
  Linux app (and a browser window) showed nothing. The iOS/Mac app is
  unchanged.

## [0.3.0] — 2026-11-18

### Security
- **Login bypass fixed.** The login cookie was signed with the same key as the
  OAuth state cookies and the signature did not cover the cookie's name, and
  `/auth/google/callback` handed a signed cookie to anyone, even with OAuth
  off. Replaying that value as the login cookie was accepted as a logged-in
  user, so anyone who could reach the server got a shell. The login cookie is
  now a token of its own (own key, login method, issue time), expires after
  7 days and is re-checked against the configuration on every request; the
  OAuth routes answer 404 when OAuth is off. **Update; everyone has to log in
  again.** If your instance was reachable by people you do not trust, look in
  the audit log for sessions whose owner is `1` or a 32-character hex string.
- Local-network bypass: connections from the machine itself are no longer
  trusted unless `WEB_TERMINAL_LOCAL_BYPASS_LOOPBACK=1` (a forwarder that adds
  no proxy headers made internet traffic look local); the `Host` header must
  name the machine (stops DNS rebinding); more proxy headers are recognised;
  and the bypass is refused inside a container. `install.sh` no longer offers
  it with Docker.
- Google OAuth without `WEB_TERMINAL_ALLOWED_EMAILS` / `_DOMAIN` refuses to
  start instead of accepting any Google account
  (`WEB_TERMINAL_ALLOW_ANY_GOOGLE=1` to override).
- Content-Security-Policy header (scripts only from the app, a nonce for the
  two inline blocks); `WEB_TERMINAL_CSP=0` turns it off.
- `public/downloads/` needs a login. Logs, `.prefs.json` and
  `.workspaces.json` are written owner-only (0600).
- Password login: the rate limit counts an IPv6 /64 as one client and forgets
  old entries; a warning at startup, and a minimum in `install.sh`, for
  passwords under 12 characters.
- Dependencies: express / body-parser / proxy-addr / qs updated (`npm audit`
  clean); node-pty pinned to an exact version.
- The Cloudflare Access key refresh on an unknown key id is limited to once a
  minute.

### Added
- A ready-made Mac app on the releases page (`scripts/mac-release.sh` builds
  it): no server inside. On its first launch it asks which web-terminal to
  open and keeps the answer for good; a bare host gets `https://` (`http://`
  for this machine or a home-network address). "Cambiar servidor…"
  (⇧⌘, in the Terminal menu, and on the "could not connect" alert) changes it.
  Apps built with `ios/local.env` keep opening their built-in server.
- Faster on slow or distant links: WebSocket compression (permessage-deflate,
  frames over 256 B), PTY output coalesced for 6 ms into one frame, and a
  mosh-style predictive echo at the shell prompt (only between OSC 133 A and
  C, normal screen, no mouse tracking, round trip ≥ 70 ms): typed characters
  show at once, faint and underlined, until the real echo replaces them.
  The round trip is measured with the keepalive pings (now every 10 s) and
  shown in the menu ("Latencia").
- Shells survive server restarts: they live in `pty-host.js`, a detached
  process the server starts once and reconnects to over a Unix socket.
  `scripts/restart-pty-host.sh` restarts it (ending the shells) when needed.
- Exact screen on reattach (scrollback, colours, alternate screen, modes)
  from a headless xterm.js mirror in pty-host, instead of replaying output.
- zsh shell integration (`shell-integration/zsh`, OSC 7 + OSC 133): new tabs
  open in the current directory, automatic tab names, running / failed / new
  output dots, Cmd+↑/↓ prompt jumps, and notifications for long commands and
  OSC 9 / 777 messages (system notification in the iOS app or the browser,
  toast in the page).
- "Open existing session": a ✕ on each row ends that shell (two taps);
  `DELETE /api/sessions/:id`, owner-only, Origin + X-WT-Action header.
- Command palette (Cmd+P / Ctrl+Shift+P / key bar): tabs, actions and saved
  commands, stored per account.
- `ios/`: native iOS wrapper app (WKWebView) without Safari's keyboard
  accessory bar, with a native clipboard bridge for OSC 52, plus
  `scripts/ios-build.sh` to build, sign and install it on a device.
- iOS app: iPad keyboard shortcuts (Cmd+T/W/1…9/D/Shift+D/F/K, Cmd+Shift+N
  new window), instant reconnect when the app returns, each window resumes
  its own workspace, Face ID / passcode lock (Settings → Terminal), an
  in-app warning and a notification before the free-account signature
  expires, home-screen quick actions (new tab + first tabs by name), image
  paste with Cmd+V, a haptic bell, and a right-click / long-press menu
  (copy, paste, paste image, find, clear).
- Apps switch to the LAN at home: after fetching a key over the public,
  Access-authenticated URL (`/api/lan-key`), they check the LAN address by
  having it sign a random nonce (`/api/lan-proof`, HMAC) and only then go
  direct; elsewhere, or if the proof fails, they stay on the public URL.
  Re-checked on return to the app and on network changes; the page reloads
  on the same workspace. Settings: "Conexión directa en casa", local address.
- Mac app: the iOS project also builds for Mac Catalyst as "Web Terminal",
  with a Terminal menu (⌘T/⌘W/⌘1…9/⌘D/⌘F/⌘K/⌘P/⌘↑↓), plain dark window, no
  lock by default, and http to localhost allowed. `scripts/mac-build.sh`.
- `window.wt` page API and a `wtEvent` message channel for the app.
- The whole Gogh catalog (~1250 themes) in the theme picker. The curated 46
  stay bundled; the rest (`public/gogh-themes-all.json`, ~400 KB) loads when
  the picker opens, or at boot when the saved theme is not curated.
  `npm run themes` refreshes both and keeps saved ids stable across upstream
  renames.
- Inline images in the terminal (Sixel and the iTerm2 protocol: `imgcat`,
  `chafa`, `yazi` previews) via `@xterm/addon-image`.
- OSC 9;4 progress: a thin bar on top of the pane and a percentage on its tab.
- ☰ → "Export pane as HTML" downloads the pane's scrollback with colours
  (`@xterm/addon-serialize`).
- JetBrains Mono, Fira Code, IBM Plex Mono and Iosevka are served by the app
  (`public/fonts`, built from `@fontsource`, SIL OFL), so they look the same on
  every device without installing anything. Only the chosen face downloads;
  panes re-measure once it has loaded.
- New app icon: a dark terminal window with macOS traffic lights and a green
  `>_` prompt. Square for iOS, rounded for "any", inset for "maskable", and a
  simplified `icons/icon.svg` for the browser tab (replaces the inline
  favicon). Service worker cache bumped so installed copies pick it up.
- One SVG icon set (Lucide paths, ISC) replaces the Unicode/emoji glyphs in
  the menu, tab bar, key bar, search bar and zen exit.
- Images into the terminal: drag & drop onto a pane, paste with Cmd/Ctrl+V,
  or the 📎 button on the phone key bar. The image is uploaded to
  `~/.web-terminal/uploads` (`WEB_TERMINAL_UPLOAD_DIR`) and its path is typed
  into the pane, so Claude Code attaches it. PNG, JPEG, GIF, WebP and HEIC
  (converted to JPEG on macOS), up to 25 MB; files older than 7 days are
  deleted. The endpoint needs auth, an allowed Origin and a custom header.

### Fixed
- Selecting text in Claude Code (tui: fullscreen) with the mouse: it re-sends
  its mouse modes on every press, and xterm 5.5, passing through plain 1000,
  dropped its drag listener, so the app got the press and the release but no
  motion, and nothing was selected or copied. The page now forwards the drag
  itself while a press belongs to the app (duplicates are dropped by xterm).
- Mac app: Ctrl+C (and every Control+letter) never reached the shell. The
  app now takes Control+letter itself while a terminal has focus and sends
  the control byte; in the find bar, palette or dialogs keys behave as usual.
- Mac app (and iPad with a mouse): dragging to select in Claude Code also
  scrolled the scrollback, because WebKit's native scroll views pan on a
  mouse drag. They now pan only with a finger; wheel and trackpad scrolling
  are unchanged, and the drag stays with the app (Claude's own selection).
- iOS/Mac app: ⌘C / Edit → Copy copies the terminal selection (the page
  reports it; WebKit alone copied nothing from the canvas).
- An expired login (Cloudflare Access or the app's own) left the panes
  "reconnecting" forever until the app was reopened. The page now checks
  /api/me without following redirects when a reconnect fails, when it comes
  back into view, and when the iOS/Mac app returns; if the login is gone it
  reloads into the login page.
- Mac app: one click on "+" could open two tabs (the web view delivered the
  click twice); a repeat within 500 ms is now ignored.
- App image paste: Finder-copied image files are uploaded, and an image that
  comes with only its own URL (a browser's "Copy Image") is pasted as an
  image; real text still pastes as text. Previously anything besides a bare
  image fell back to text and pasted nothing useful.
- Garbled text after switching tabs with GPU rendering (top's "%CPU" came
  back as "dlVLb"): panes rebuild the shared WebGL glyph atlas when their tab
  returns to the screen.
- The key bar's top row on iPad: the controls were scattered across the full
  screen width (and a stray spacer pushed "hide keyboard" onto a hidden second
  line). It is now a three-group toolbar as wide as the keys: show/hide keys on
  the left, copy and image in the centre, hide keyboard on the right, with
  26px tap targets and labels (icons only on narrow phones).
- The white scrollbar track down the side of every pane on macOS with a mouse;
  it is now thin and follows the theme.

### Changed (layout)
- Touch devices: the key bar's controls (show keys, palette, image, hide
  keyboard) are icons in the tab bar, and the bar itself only appears while
  its keys are shown. Tab bar 42 → 34 px, thinner pane margins, half the
  bottom safe-area inset, and the "connected" status line is hidden unless
  there is a problem or a message — about 60 px more terminal on an iPad.

### Removed
- The touch copy overlay (key bar "copiar" button and long-press): copying
  now goes through the terminal itself (OSC 52 from apps such as Claude Code,
  Cmd+C / Ctrl+Shift+C on a selection).

### Changed
- xterm.js addons pinned to the releases built for xterm 5.5 (search 0.15,
  webgl 0.18, web-links 0.11, unicode11 0.8, clipboard 0.1); 0.2.0 shipped
  the xterm 6 builds by mistake.
- Closing a tab or a pane with its ✕ takes two taps: the first turns it into
  a red "¿Cerrar?" for 3 s, the second closes. Stray taps no longer kill a
  shell. The menu's close actions are unchanged.
- `exit` (or Ctrl+D) closes the pane, and its tab when it was the only pane.
  In the last tab a fresh shell replaces it instead.
- "Open existing session" lists each session under its tab name, with the
  program running in it (zsh, claude, vim…), and reopens it with that name.
- The per-pane title bar (title, ⇋ ⇵ ✕) is hidden to give the terminal more
  room. Split and close are in the ☰ menu and on Cmd/Ctrl+D, Cmd/Ctrl+Shift+D.

## [0.2.0] — 2026-10-02

### Added
- Cloudflare Access auth (`WEB_TERMINAL_CF_ACCESS_TEAM` + `_AUD`): every
  request through the tunnel must carry a valid Access JWT, or it gets a 403.
- Find in scrollback: Cmd+F (macOS) / Ctrl+Shift+F, with match count, and
  Enter / Shift+Enter to step through.
- Clickable URLs (Cmd/Ctrl+click), Unicode 11 widths (emoji, CJK), and GPU
  (WebGL) rendering while the background is opaque.
- OSC 52: apps in the shell (vim, tmux, Claude Code) can copy to the browser
  clipboard. Write-only — a process can never read the clipboard.

### Fixed
- Stray mouse reports (`<35;12;40M`) after a TUI dies with mouse tracking on.
  The server drops them when the bare shell is in the foreground, and a pane
  that reattaches to a fresh shell resets its terminal modes.
- A rejected WebSocket origin (4003) now explains itself in the pane.

### Security
- The audit log no longer stores typed text, only the length of each line
  (typed lines can be passwords or tokens). `WEB_TERMINAL_AUDIT_INPUT=1`
  restores the full text.
- The local bypass and WebSocket origin check no longer trust the Tailscale
  range (100.64/10).
- `qs` bumped to 6.16 via express 4.22.3 (two moderate advisories). `npm audit`: 0.

## [0.1.1] — 2026-08-18

### Security
- Update `ws` to 8.21.3 (fixes a high-severity uninitialized-memory disclosure
  and two DoS advisories in the WebSocket layer) and `express` to 4.22.2
  (vulnerable `qs`). Dev-only `esbuild` bumped to 0.28.2. `npm audit`: 0.

## [0.1.0] — 2026-08-18

First packaged, self-hostable release.

### Added
- Browser terminal: real PTY streamed over WebSocket, split panes, tabs, and
  sessions that survive reconnects.
- Theme picker with curated [Gogh](https://github.com/Gogh-Co/Gogh) palettes,
  plus per-account theme/font, persisted server-side.
- Phone/iPad support: installable PWA, safe-area handling, on-screen key bar
  (Termux-style, with an arrow d-pad and enter), zen mode, and touch copy via a
  native-selection overlay.
- Two auth methods — shared password (`WEB_TERMINAL_PASSWORD`) and Google OAuth
  (restricted by domain or an email allowlist) — plus an optional local-network
  bypass. At least one is required at startup.
- Guided installer (`install.sh`): local vs Docker, auth choice, prompts for the
  env it needs, writes a `chmod 600 .env`, then builds/runs.
- Docker support: `Dockerfile` (Debian-slim so node-pty prebuilds load) and
  `docker-compose.yml`.
- `README.md`, `.env.example`, MIT `LICENSE`.

### Security
- Shell environment is sanitized: `WEB_TERMINAL_*` and Google secrets are
  stripped from what the PTY inherits.
- WebSocket handshakes are checked against an allowed-origin list (CSWSH).
- Per-user cap on concurrent terminals.
- Security headers set at the origin (`nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy`, COOP, and HSTS over HTTPS).

[Unreleased]: https://github.com/damillano93/web-terminal/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/damillano93/web-terminal/releases/tag/v0.4.0
[0.3.0]: https://github.com/damillano93/web-terminal/releases/tag/v0.3.0
[0.2.0]: https://github.com/damillano93/web-terminal/releases/tag/v0.2.0
[0.1.1]: https://github.com/damillano93/web-terminal/releases/tag/v0.1.1
[0.1.0]: https://github.com/damillano93/web-terminal/releases/tag/v0.1.0
