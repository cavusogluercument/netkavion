# Netkavion

**Build meaningful professional connections. Discover your next opportunity.**

Independent, full-stack professional networking portfolio release with an original Turkish-language interface, persistent SQLite storage, and real interactions. Netkavion is not affiliated with LinkedIn or any existing networking service.

[English](README.md) · [Türkçe](README.tr.md) · [API](docs/API.md) · [Architecture](docs/ARCHITECTURE.md) · [Changelog](CHANGELOG.md)

![Netkavion home feed, captured from the running application](docs/screenshots/02-feed.png)

## Run locally — v1.0.0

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
| Account | Register, sign in, sign out, hashed passwords, cookie session, password change, revoke other sessions, basic process-local authentication throttling |
| Feed | Network/all/own posts, publish and delete own posts, likes, comments, bookmarks |
| Network | Search by name, headline or skill; request, accept, reject, remove connections |
| Jobs | Search, work model filters, detail, save, application note and application tracking |
| Employer | Create/edit own company and job listings, publish, close/reopen, review local applications and update recruiting stage |
| Application tracking | Applicant-only progress history, status notifications and withdrawal |
| Messaging | Conversation list, stored direct text messages between accepted connections |
| Companies | Company directory, follow/unfollow, open listing counts |
| Notifications | Stored event notifications, unread counter, mark all read |
| Profile | Editable identity, skills, experience, education, portfolio projects, certificates, avatar and cover |
| Profile settings | Open to work, member/connection/private extended profile visibility |
| CV | Preview and download printable HTML resume (browser Print → Save as PDF) |
| Saved | Saved posts and jobs |
| Responsive UI | Desktop sidebar and scrollable mobile navigation |

All example names, companies, and jobs are illustrative seed data. Applications are **recorded locally only**; owners of locally created postings can review them in the employer workspace. They are not sent to an outside employer. Company ownership is self-created in this demonstration, not legally verified.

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

### Recruiting and account security

| Company creation | Job publishing |
|---|---|
| ![Create company](docs/screenshots/23-company-create.png) | ![Publish job](docs/screenshots/24-job-publish.png) |
| **Employer dashboard** | **Candidate pipeline** |
| ![Employer dashboard](docs/screenshots/25-employer-dashboard.png) | ![Pipeline](docs/screenshots/26-applicant-pipeline.png) |
| **Application tracking** | **Account security** |
| ![Application tracking](docs/screenshots/27-application-tracking.png) | ![Account security](docs/screenshots/29-account-security.png) |

### Mobile
<img src="docs/screenshots/13-mobile-feed.png" alt="Mobile feed, 390px wide" width="300"> <img src="docs/screenshots/28-mobile-employer.png" alt="Mobile employer, 390px wide" width="300">

## Tests

```bash
npm test                  # Node test runner, no dependencies required
npm ci                    # install browser-test development dependency
npx playwright install chromium
npm run screenshots       # browser smoke test and screenshot generation
```

**Local verification:** 25 API/integration tests passed; Chromium smoke test passed. See [API test log](docs/API-TEST-RESULTS.txt) and [browser test log](docs/BROWSER-TEST-RESULTS.txt). 29 screenshots captured. See [GitHub Actions](https://github.com/cavusogluercument/netkavion/actions) for remote CI status. The v0.2 mobile overflow detected on GitHub was addressed in the responsive layout.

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

## Try the recruiting workflow

1. In the employer panel, create a company and publish a test opening.
2. Open another browser profile or private window, register a separate local account and apply.
3. Return to the employer panel, select the opening and move the candidate through reviewing, interview and offer (or rejection).
4. The candidate can see the stage history in **Başvuru takibi** and withdraw. A withdrawn application cannot be resubmitted for the same opening. Closing a job blocks new applications without deleting the history.

## Status

Version **1.0.0** is the final local portfolio release, not a production service. Do not expose it publicly as-is. No WebSocket/push, email verification, lost-password recovery, organization verification, admin/moderation workflow, distributed abuse protection, production deployment or load testing is provided. Profile privacy controls apply to extended profile details; the member name, headline, avatar and existing posts remain discoverable by authenticated users. See [SECURITY.md](SECURITY.md) and [roadmap](docs/ROADMAP.md).

## License

MIT. Brand name is a working choice: an exact-name web search on 2026-12-20 found no matching indexed results for Netkavion, including GitHub, app-store and domain-keyword searches. Formal trademark and domain availability were not independently certified.
