# Netkavion

**Build meaningful professional connections. Discover your next opportunity.**

Independent, full-stack professional networking MVP with an original Turkish-language interface, persistent SQLite storage, and real interactions. Netkavion is not affiliated with LinkedIn or any existing networking service.

[English](README.md) · [Türkçe](README.tr.md) · [API](docs/API.md) · [Architecture](docs/ARCHITECTURE.md) · [Changelog](CHANGELOG.md)

![Netkavion home feed, captured from the running application](docs/screenshots/02-feed.png)

## Run locally

Requires **Node.js 22.13+** (Node 24 recommended). The runtime uses only built-in Node modules, so no installation is required to start the application.

```bash
git clone https://github.com/cavusogluercument/netkavion.git
cd netkavion
npm start
```

Open **http://127.0.0.1:3000**. Select **Demo hesabını keşfet** or register a new account. The demo database is created automatically on first run.

Demo credentials: `demo@netkavion.test` / `DemoPass2026!` (local demo only).

## Implemented modules

| Module | Working functionality |
|---|---|
| Account | Register, sign in, sign out, hashed passwords, cookie session |
| Feed | Network/all/own posts, publish and delete own posts, likes, comments, bookmarks |
| Network | Search by name, headline or skill; request, accept, reject, remove connections |
| Jobs | Search, work model filters, detail, save, application note and application tracking |
| Messaging | Conversation list, stored direct text messages between accepted connections |
| Companies | Company directory, follow/unfollow, open listing counts |
| Notifications | Stored event notifications, unread counter, mark all read |
| Profile | Editable identity, skills, experience, education, portfolio projects, certificates, avatar and cover |
| Profile settings | Open to work, member/connection/private extended profile visibility |
| CV | Preview and download printable HTML resume (browser Print → Save as PDF) |
| Saved | Saved posts and jobs |
| Responsive UI | Desktop sidebar and scrollable mobile navigation |

All example names, companies, and jobs are illustrative seed data. Applications are **recorded locally only**; they are not sent to an outside employer.

## Live application screenshots

These PNGs were captured from the running server using Chromium. They are **not mockups**.

| Account | Feed |
|---|---|
| ![Sign in](docs/screenshots/01-login.png) | ![Feed](docs/screenshots/02-feed.png) |
| **Registration** | **Create post** |
| ![Register](docs/screenshots/15-register.png) | ![Create post](docs/screenshots/10-create-post.png) |
| **Network** | **Connection requests** |
| ![Network](docs/screenshots/03-network.png) | ![Connection requests](docs/screenshots/14-connection-requests.png) |
| **Jobs** | **Job application** |
| ![Jobs](docs/screenshots/04-jobs.png) | ![Apply](docs/screenshots/11-job-application.png) |
| **Messaging** | **Companies** |
| ![Messages](docs/screenshots/05-messages.png) | ![Companies](docs/screenshots/06-companies.png) |
| **Notifications** | **Profile** |
| ![Notifications](docs/screenshots/07-notifications.png) | ![Profile](docs/screenshots/08-profile.png) |
| **Profile edit** | **Saved items** |
| ![Edit profile](docs/screenshots/12-profile-edit.png) | ![Saved](docs/screenshots/09-saved.png) |

| **Experience and education** | **Portfolio and certificates** |
|---|---|
| ![Experience and education](docs/screenshots/16-experience-education.png) | ![Portfolio and certificates](docs/screenshots/17-portfolio-certificates.png) |
| **Add portfolio entry** | **Privacy settings** |
| ![Add portfolio entry](docs/screenshots/18-portfolio-create.png) | ![Privacy settings](docs/screenshots/19-privacy-settings.png) |
| **Profile media** | **CV preview** |
| ![Profile media](docs/screenshots/20-profile-media.png) | ![CV preview](docs/screenshots/21-cv-preview.png) |
| **Other member profile** | |
| ![Member profile](docs/screenshots/22-member-profile.png) | |

### Mobile
<img src="docs/screenshots/13-mobile-feed.png" alt="Mobile feed, 390px wide" width="300">

## Tests

```bash
npm test                  # Node test runner, no dependencies required
npm ci                    # install browser-test development dependency
npx playwright install chromium
npm run screenshots       # browser smoke test and screenshot generation
```

**Local verification:** 15 API/integration tests passed; Chromium smoke test passed. See [API test log](docs/API-TEST-RESULTS.txt) and [browser test log](docs/BROWSER-TEST-RESULTS.txt). 22 screenshots captured. GitHub Actions workflow is supplied; remote CI success is not yet verified.

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| PORT | 3000 | HTTP listening port |
| HOST | 127.0.0.1 | Bind address |
| DB_PATH | data/netkavion.sqlite | SQLite database file |
| DEMO_MODE | enabled | Set 0 to disable demo entry and demo-password login |
| COOKIE_SECURE | unset | Set 1 behind HTTPS to require Secure cookies |
| CHROMIUM_PATH | Playwright installed browser | Optional path for screenshot tests |

Windows PowerShell: `$env:PORT=8080; npm start`.

## Status

Version **0.2.0** is an MVP for local demonstration and portfolio use. Do not expose it publicly as-is. No WebSocket/push, email verification, account recovery, employer dashboard, moderation tooling, anti-abuse/rate limiting, production deployment or load testing is provided. Profile privacy controls apply to extended profile details; the member name, headline, avatar and existing posts remain discoverable by authenticated users. See [SECURITY.md](SECURITY.md) and [roadmap](docs/ROADMAP.md).

## License

MIT. Brand name is a working choice: an exact-name web search on 2026-12-20 found no matching indexed results for Netkavion, including GitHub, app-store and domain-keyword searches. Formal trademark and domain availability were not independently certified.
