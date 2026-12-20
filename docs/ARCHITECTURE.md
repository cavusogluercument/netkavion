# Architecture

Netkavion is a same-origin modular monolith.

```text
Browser: HTML/CSS + JavaScript SPA
  | HTTP JSON, session cookie
Node.js HTTP server (src/server.mjs)
  | prepared statements and domain checks
SQLite (src/db.mjs)
  | initial seed
src/seed.mjs
```

## Repository

- `public/`: SPA, layout, responsive styles, browser logic.
- `src/`: API, persistence and seed.
- `tests/`: isolated SQLite API/integration tests.
- `scripts/screenshots.mjs`: isolated Chromium smoke test + capture.
- `docs/screenshots/`: actual application screenshots.
- `.github/workflows/ci.yml`: CI configuration; remote success not yet verified.

## Relationships

Users have sessions and posts. Posts have likes, comments and bookmarks. Directed connection requests transition from pending to accepted; accepted relations are interpreted symmetrically. Members can follow companies; companies have jobs; members save/apply to jobs. Messages store sender, recipient, body and read flag. Notifications store recipient, event and read flag.

Session identifiers are random and stored as SHA-256 hashes. Passwords use scrypt with independent random salts. Foreign keys are enabled. SQLite WAL mode is requested for file-based databases. Values are parameterized; table/column names for toggle operations are fixed by API code.

## Data lifetime

The local file remains between restarts. First start inserts illustrative seed records. Tests use isolated in-memory databases. No data is sent to a third-party API.

## Extended profiles (v0.2.0)

`src/profile.mjs` defines additive `profile_settings`, `profile_entries` and `profile_media` tables and the escaped, printable CV renderer. Existing users retain their records when opening a v0.1 database. Entry mutations require ownership. Extended profile reads enforce visibility; basic member identity and existing posts remain available to signed-in users. Media is stored as bounded image BLOBs, with the browser performing resize/re-encoding. The server provides same-origin authorized reads and basic signature/size validation.
