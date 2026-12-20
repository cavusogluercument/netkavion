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
- `.github/workflows/ci.yml`: CI configuration, not yet executed remotely.

## Relationships

Users have sessions and posts. Posts have likes, comments and bookmarks. Directed connection requests transition from pending to accepted; accepted relations are interpreted symmetrically. Members can follow companies; companies have jobs; members save/apply to jobs. Messages store sender, recipient, body and read flag. Notifications store recipient, event and read flag.

Session identifiers are random and stored as SHA-256 hashes. Passwords use scrypt with independent random salts. Foreign keys are enabled. SQLite WAL mode is requested for file-based databases. Values are parameterized; table/column names for toggle operations are fixed by API code.

## Data lifetime

The local file remains between restarts. First start inserts illustrative seed records. Tests use isolated in-memory databases. No data is sent to a third-party API.
