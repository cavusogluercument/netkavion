# API reference

Application API is served from the same origin, prefix `/api`. JSON requests use `Content-Type: application/json`. Except session, demo, health, login and registration, routes require a valid HttpOnly cookie. Errors use `{"error":"message"}`.

| Method | Path | Input / purpose |
|---|---|---|
| GET | /health | Service check |
| GET | /session | User and demo flag |
| POST | /demo | Create a local demo session |
| POST | /register | name, email, password |
| POST | /login | email, password |
| POST | /logout | Revoke current session |
| PATCH | /account/password | current_password, new_password; rotates all sessions; not available to shared demo |
| POST | /account/sessions/revoke | Retain current session, revoke others |
| GET | /me | Current profile and counters |
| PATCH | /me | name, headline, bio, location, skills (comma separated) |
| GET | /profile | Current extended profile, entries and settings |
| GET | /profiles/:id | Member profile, filtered by extended-profile visibility |
| PATCH | /profile/settings | visibility: members/connections/private; open_to_work: boolean |
| POST | /profile/entries | kind, title, subtitle, start_month/end_month (YYYY-MM or empty), description, url (HTTP/S) |
| PATCH | /profile/entries/:id | Same entry fields; owner only |
| DELETE | /profile/entries/:id | Owner only |
| POST | /profile/media/:kind | avatar/cover; mime and base64 data, JPEG/PNG/WebP, up to 350 KB |
| DELETE | /profile/media/:kind | Remove own media |
| GET | /profiles/:id/media/:kind | Authenticated avatar/allowed cover bytes |
| GET | /profile/cv | Print-friendly HTML; download=1 for attachment |
| GET | /feed | filter=network, saved, mine or all |
| POST | /posts | body, tag |
| DELETE | /posts/:id | Delete own post |
| POST | /posts/:id/like | Toggle reaction |
| POST | /posts/:id/bookmark | Toggle bookmark |
| GET | /posts/:id/comments | List comments |
| POST | /posts/:id/comments | body |
| GET | /people | q (search) |
| POST | /connections/:id | Request connection |
| PATCH | /connections/:id | Accept incoming request |
| DELETE | /connections/:id | Reject, cancel or remove |
| GET | /companies | Directory with follow states |
| POST | /companies/:id/follow | Toggle follow |
| GET | /jobs | q, mode, filter=saved/applied |
| POST | /jobs/:id/save | Toggle job saved state |
| POST | /jobs/:id/apply | note (optional) |
| GET | /employer | Companies and jobs owned by current member |
| POST | /employer/companies | name, sector, location, bio |
| PATCH | /employer/companies/:id | Same fields; owner only |
| POST | /employer/jobs | company_id, title, location, mode, type, description, skills |
| PATCH | /employer/jobs/:id | Same job fields except company_id; owner only |
| PATCH | /employer/jobs/:id/status | status: open/closed; owner only |
| GET | /employer/jobs/:id/applications | Submitted notes, names and stages; owner only |
| PATCH | /employer/jobs/:id/applications/:userId | status; validates stage transition |
| GET | /applications | Current member's application history and event list |
| POST | /applications/:id/withdraw | Withdraw own application (job id) |
| GET | /messages | Conversations |
| GET | /messages/:id | Direct message history, marks messages read |
| POST | /messages/:id | body; accepted connection required |
| GET | /notifications | List events |
| POST | /notifications/read | Mark all read |

HTTP status: 200 success, 201 creation, 400 validation, 401 auth required, 403 forbidden, 404 missing, 409 conflict, 413 oversized request, 429 rate limit.

Status flow: submitted → reviewing → interview → offer; employer can reject submitted/reviewing/interview. The applicant can withdraw submitted/reviewing/interview/offer. Rejected or withdrawn applications are terminal; duplicate applications are prevented. Closed postings accept no new applications. For seeded legacy applications, the initial status is submitted. Auth endpoint throttles are per process and direct socket address, not distributed.
