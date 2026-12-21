# Security and deployment notice

This release is a local MVP, not audited production software. Do not bind to a public network without engineering and operational hardening.

Implemented: password rotation with old-session invalidation, other-session revocation, bounded process-local auth rate limiting, owner-only recruiting operations, candidate-only application history, salted scrypt passwords, random expiring sessions with hashed database tokens, HttpOnly SameSite=Strict cookies, optional Secure cookie for HTTPS, same-origin mutation checks when Origin is supplied, prepared SQL statements, escaping of displayed user content, basic authorization and length checks, CSP and security headers.

Not implemented: full CSRF threat-model verification, distributed rate limiting, MFA, email verification, recovery, account deletion, reporting/blocking, session administration, comprehensive spam defenses, media screening, automated dependency/security scanning, security review, HTTPS termination, backups, compliance controls or production data retention.

The demo account is intentionally shared in local demo mode. Do not use real personal data or credentials in it. All applications and messages remain in the application database. Set DEMO_MODE=0 to disable the demo entry; seed data is still present. Remove seed data and build real operational policies before deployment.

Profile visibility restricts extended profile fields, entries and cover images. Authenticated members can still see names, headlines, avatars and existing posts regardless of profile setting. Media uploads are limited by size and checked against image signatures; this is not complete server-side image decoding or screening. Only upload non-sensitive illustrative images in demo mode. The public GitHub repository contains source and demonstration screenshots, not a public live service.


Company registration in this local application is self-asserted; an account may create a company but cannot claim existing seeded companies. There is no legal/business ownership verification, employer moderation or staff role system. Applicant notes are visible to the posting owner and applicant; do not enter confidential material in this portfolio demo. Do not use the shared demo account for real hiring. Rate limits reset at restart and apply to the HTTP socket address (a reverse proxy may cause users to share a bucket). A production deployment needs independent security and privacy review plus robust distributed abuse prevention.
