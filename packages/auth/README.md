# Authentication

Auth.js owns an encrypted HttpOnly session cookie per app. Access tokens and a
minimal profile are exposed to clients; refresh tokens stay private. Backend
calls use Bearer authentication without enabling credentialed cross-origin cookies.

## Shared flows

- Login uses controlled Auth.js credentials error codes for invalid credentials,
  verification required, unavailable accounts and temporary service failures.
- Signup maps customer `termsAndCondition`/`phoneNumber` separately from partner
  `termsAndConditions`; partners do not need a phone number at account creation.
- Forgot/reset password use shared React Query mutations and password criteria.
  Active reset links use `/auth/reset-password?token=...` and send only
  `{ token, password }`. A rejected current password does not discard the token.
- Public email verification uses `/auth/verify-email?token=...`. A separate
  credentials provider exchanges `{ token }` server-side, validates the backend
  response, and establishes the Auth.js session. Browser-supplied profile/token
  pairs are never accepted as credentials. The token-only contract follows the
  frontend/backend agreement; published Swagger may still describe email/Base64.
- Verification automatically shows progress, confirmed success, then navigation.
  React Query deduplicates overlapping mounts; retries are explicit. The server
  also shares successful exchanges for five seconds in one process. Cross-instance
  exactly-once exchange still requires backend idempotency or rotation grace.
- Resend verification is available for customers and partners using an email form
  and the existing cooldown. No admin resend endpoint is assumed.
- The legacy Base64 decoder is available in `src/lib/auth-link.ts`, but not used by
  active flows. `nuqs` reads client query parameters through AppProviders' adapter.

## Session boundaries and routing

`createAuthProxy` supplies shared navigation policy; each app wraps it with its own
Auth.js instance and public/protected route rules. The installed lazy Auth.js
wrapper resolves asynchronously, so each app exports an actual async Proxy function.

`next` preserves internal pathname/query destinations through login and recovery.
It is validated again before navigation; external URLs and auth loops fall back to
the configured app destination. Proxy cannot read URL fragments. An email opened
elsewhere only preserves `next` if the backend includes it; no email-link change is
assumed here.

Proxy does not refresh backend tokens. Renewable sessions visit `/auth/renew`,
where shared recovery explicitly reads the cookie-writing Auth.js session endpoint
and synchronizes SessionProvider, including on client navigation. An
unavailable refresh is recoverable; rejected or expired refresh tokens require
login. `SessionGate` covers terminal client session changes. Protected server
operations use `requireAuthSession`, optionally with a cookie-writing server-action
renewal adapter. Backend endpoints still enforce permissions independently.

`createAuthenticatedApiClient` receives session read/update callbacks and an
optional `onSessionExpired` callback for the consuming app to route terminal expiry.
It coordinates refresh, retries safe reads once, and requires explicit opt-in to
replay writes. Create user-specific server clients per request.

`useLogout` cancels active requests, clears the isolated app query cache, ends the
session and replaces navigation without `next`. Apps compose the shared
`LogoutButton` and `LogoutProgress` components with this hook; keep pending progress
above SessionGate so intentional logout cannot race the gate's expiry redirect.
No backend token revocation endpoint is integrated.

## App adapters and pending work

Admin mounts login/recovery, route protection, server guards and logout. Web and
partners mount their own auth providers, handlers, pages and cookie names. Their
`AUTH_SECRET` and `NEXT_PUBLIC_API_URL` must be configured using the env schema;
see each app's `.env.example`. Business onboarding is outside this package.

Admin invitation delivery, recipient password creation and automatic session entry
after admin verification remain unresolved. `/auth/verify-email` explains that
pending integration. The app-specific TeamInviteForm and shared NewPasswordForm
remain available for connection after the contract is confirmed. Google auth stays
optional; no Google provider is configured by default.

Admin login was confirmed working by the user after accepting missing profile
display names. Other backend flows have not been verified with real accounts or
emails.
Temporary tests and a local synthetic backend are used for validation and removed
before delivery, as requested. Refresh coordination is process-local; backend
refresh rotation grace remains an integration consideration.
