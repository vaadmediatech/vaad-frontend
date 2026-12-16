# Authentication core

Auth.js manages an encrypted HttpOnly session cookie. The client session exposes
an access token and minimal profile; the refresh token remains private. Browser
API requests go directly to the backend using the access token. No localStorage
persistence or request-forwarding layer is used.

## Structure

- `types/`: shared contracts and Auth.js type extensions.
- `schemas/`: flow-specific validation (`login.ts`) and backend responses.
- `server/auth-api.ts`: calls the backend login and refresh endpoints.
- `server/providers/credentials.ts`: Auth.js credentials integration.
- `server/callbacks/`: token lifecycle and public session mapping.
- `server/refresh.ts`: expiry and refresh-failure handling.
- `server/refresh-coordinator.ts`: overlapping refresh requests.
- `server/create-auth.ts`: assembles the Auth.js configuration.
- `client/`: Auth.js client exports and authenticated API-client adapter.
- `components/`: responsive auth layout and shared login form using shadcn Field.
- `hooks/use-login.ts`: login mutation through Auth.js credentials sign-in.
- `assets/images`, `assets/icons`: separate `authImages` and `authIcons` collections.

`createAuth` accepts the app configuration, backend audience (`users`, `admins`,
`media-partners`), API URL and secure-cookie setting. Auth.js reads `AUTH_SECRET` and infers host
trust from its environment; apps validate the secret. Cookies
are isolated by app. JWT expiry is decoded with jose for scheduling, not signature
verification; the backend validates its tokens.

`createAuthenticatedApiClient` receives `getSession` and `refreshSession`
callbacks. The app supplies its current session snapshot and Auth.js `update()`;
features do not manage tokens. The adapter renews expired access and the Axios
client coordinates a single retry for safe reads. Writes require explicit opt-in
to replay after refresh.

## Integration boundary

Admin mounts the Auth.js handlers and session provider and exposes the shared
login form at `/login`. Google sign-in is rendered only when a handler is supplied;
admin does not enable it or registration. The form uses React Hook Form and the
login schema; the artwork is hidden below the desktop breakpoint.

Admin also exposes `/forgot-password` and `/reset-password`. Recovery forms use
shared mutations and validation. A successful email request opens the check-email
screen with a 60-second resend cooldown. The reset screen reads `token` using nuqs;
its query key is configurable. Missing, expired JWT or rejected reset tokens show
the invalid/expired-link screen. JWT decoding is a UI hint, not verification.

Reset requests send `{ password, token }` in the JSON body, using the token read
from the reset URL. Countdown state and formatting live in the shared UI hook
`useCountdown`; the `Countdown` component displays its value. Suspense fallbacks
use the shared `Loading` component.
Protected routes and logout remain subsequent steps; logout must clear user-specific
query caches as well as the session.

Refresh must run where a response can save the replacement cookie. Read-only
Server Component session reads do not refresh; an expired session reports
`RefreshUnavailable` until renewed through the Auth.js session endpoint or an
update from a Server Action. Each protected server operation still checks auth.

## Backend details still open

- A replacement refresh token is returned; old-token invalidation is unconfirmed.
- Refresh coordination currently covers one process and a five-second overlap
  window. Multiple instances require backend rotation grace or shared coordination.
- Logout clears our session; backend token revocation is not implemented.
- No current-user endpoint is integrated. Profile comes from login/refresh.
- Future admin roles/permissions are deferred; none are invented for other apps.
- Direct browser requests require the backend to allow each app origin and the
  Authorization header through CORS. Sharing this package does not provide SSO.

Dependency versions live in the pnpm catalog. Auth.js uses pinned
`next-auth@5.0.0-beta.32`; no auth request has been sent to the live backend.
