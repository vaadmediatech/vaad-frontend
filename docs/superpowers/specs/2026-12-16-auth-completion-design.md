# Auth package completion

Status: approved by the user. Product implementation has not started.

Use the existing nuqs setup to read client-side token and next query parameters. Reuse NuqsAdapter from AppProviders and place Suspense boundaries where required. Proxy reads the request URL directly; server entry points independently validate input and redirect destinations.

## Intent and scope

Complete the shared auth flows and their app adapters, preserving the existing Auth.js session model, React Query mutations, shadcn forms and design tokens. Finish shared auth and admin integration first, then mount auth in web and partners. Business onboarding and dashboards are outside scope.

Follow AGENTS.md, inspect existing reusable code before adding anything, and consult the installed Next.js documentation before writing Next.js code. Preserve the user's existing route moves under apps/admin/app/(auth)/auth and their untracked docs/api.md.

## Approaches considered

- Duplicate flows and guards in each app: straightforward locally, but repeats validation and session behavior. Rejected.
- Keep reusable auth behavior in packages/auth and API transport normalization in packages/api-client; apps provide configuration, routes and domain-specific adapters. Selected with the user because it follows the existing audience model and package boundaries.
- Introduce a generalized auth/provider framework: unnecessary for these three existing audiences. Rejected.

Verification progression is automatic rather than requiring a Continue button, as selected by the user.

## API errors and login failures

Normalize backend message strings and string arrays centrally. ApiError retains HTTP status, Axios transport code, a readable Error.message and the individual normalized messages. Malformed/empty messages use a safe fallback. Preserve cancellations and rejected promises; report a failure once. Do not infer field names from plain validation messages or invent backend business codes.

Login already catches failures. Improve preservation of useful distinctions across the Auth.js credentials boundary instead of replacing basic error handling. Use controlled, safe error categories for invalid credentials, verification required, unavailable accounts and temporary failures where the backend response supports those distinctions. A 403 alone cannot identify verification-required. Unknown responses retain a generic fallback; do not invent server behavior or expose raw internal errors.

## Signup

Reuse the existing audience configuration and password criteria. Keep mapping small and explicit in the signup API module:

- users: fullName, email, password, phoneNumber, termsAndCondition.
- media-partners: fullName, email, password, termsAndConditions.

Do not send confirmPassword. Media-partner validation and presentation must not require a phone number. Share common fields without a large component controlled by unrelated mode flags.

## Links and recovery

The user's agreed backend direction is a plain token query parameter. Active reset and verification flows use token alone; do not add an email dependency now. This is a session-supplied contract decision even where the published documentation differs. Record any observed integration mismatch rather than claiming live validation.

Keep a small schema-validated Base64 JSON decoder for the older token/email format available but disconnected from active flows, as explicitly requested. Do not guess link formats automatically.

Reset retains existing password/confirmation validation, token rejection handling and successful redirect to login. A 400 for the current password allows another attempt with the same token. Opaque token expiry is determined by the backend; JWT decoding remains only a hint.

Update old auth paths consistently to /auth/login, /auth/forgot-password, /auth/reset-password and the existing /auth/team-invite route. Include Auth.js configuration, form links, redirects and app configuration.

## Verification and resend

Provide shared verification API/mutation and presentation, with thin app route adapters at /auth/verify-email. Validate the response using the existing backend session contract. Exchange the token on the server through a validated Auth.js entry point and create the encrypted session there; never accept browser-supplied profile/access/refresh tokens as proof of authentication. Reuse the existing session parsing and callbacks.

Prevent duplicate exchanges caused by rendering or remounts: verification tokens may be single-use. Do not automatically retry the exchange. If a network interruption makes the outcome uncertain, offer retry/recovery without asserting that the token expired.

Reuse the existing auth layout, Logo and Loading variant="shimmer". Use an open content area without adding a boxed card. Keep the layout stable and progress automatically:

1. Verifying your email… while the exchange runs.
2. Email verified with a restrained checkmark once verification and session creation succeed.
3. Opening your dashboard… during navigation to the valid destination or app default.

Briefly hold success so it registers; avoid fake setup stages or fabricated percentage progress. Respect reduced motion. Keep non-visual logic in hooks/utilities and reuse existing timing utilities where applicable.

Invalid, used, missing or expired tokens have an appropriate recovery screen. Network errors offer Retry. Customers and media partners use their documented resend-verification endpoint with the existing email form/schema and countdown. Resend confirmation must not disclose account existence. When an expired token-only link supplies no email, ask the user for email rather than inventing it. Keep next through recovery where feasible. Do not invent an admin resend endpoint.

## Destination restoration

Use a shared validator for next and shared redirect construction. An unauthenticated request to /settings?tab=security goes to /auth/login?next=%2Fsettings%3Ftab%3Dsecurity and returns there after login.

- Attempt available session renewal before treating access-token expiry as terminal.
- Preserve pathname and query string. Proxy cannot see URL fragments; client-side handling may preserve them if available.
- Accept only internal destinations in the consuming app. Reject external/protocol-relative URLs, malformed values and auth-page destinations that create loops. Canonicalize before checking; do not trust a TypeScript route cast as runtime validation.
- Validate next both when constructing links and immediately before navigation. Use the configured app default on rejection or absence.
- Carry next through relevant login, verification and recovery steps. An email opened in another browser cannot recover browser-local context unless the link carries it; do not promise otherwise or change backend email payloads speculatively.
- Handle terminal expiry discovered by authenticated client requests as well as protected-page requests. Temporary refresh failures retain a recoverable state and must not force permanent logout.
- Intentional logout does not restore the page the user chose to leave.

## Route protection and server guards

Place reusable session assessment and redirect behavior in packages/auth. Each app's proxy.ts is a thin adapter supplying its auth instance, login destination and route policy. Keep app paths and protected/public route choices in the consuming app. Exclude Auth.js endpoints, assets and public auth routes from redirect loops.

Proxy performs lightweight navigation checks, not authorization for every operation. Do not rotate tokens in a read-only context that cannot persist the replacement cookie. Arrange recoverable renewal through the existing Auth.js session mechanism where needed, following installed documentation.

Server Actions and protected server data operations use shared session validation, including session error/expiry handling and audience checks where required. Extend existing location-action guards instead of introducing a parallel auth system. Backend APIs remain responsible for validating bearer tokens and enforcing domain permissions. Do not invent admin role contracts.

## Logout

Show the shared Loading component with Logging out… immediately and prevent duplicate clicks. Cancel active user-specific queries before clearing their cache so late responses do not repopulate it. End the Auth.js session and replace navigation with /auth/login without next. On failure, show an actionable error and restore interaction; do not claim logout succeeded. No backend token-revocation endpoint is assumed.

## App integration

Admin integration comes first. Web and partners then mount the shared forms, providers, Auth.js handlers and thin protection adapters with their own audiences/cookies/configuration. Use existing app defaults; do not create placeholder dashboards or business setup operations to support the animation. Google authentication remains optional.

## Explicitly unresolved admin invitation contract

Admin invitation email delivery, recipient password creation and the post-verification login sequence remain unresolved pending the user's backend discussion. The published description says an admin creates an account with a starting password, receives a link to share and no automatic email; another description mentions login after verification already returns tokens.

Preserve the reusable NewPasswordForm and app-specific TeamInviteForm boundary for later connection. Do not invent an accept-invitation endpoint, repurpose reset-password for invitations or present a successful admin invitation/password flow. Shared verification primitives may be implemented, but admin automatic post-verification session entry must not be presented as an approved contract. Keep this unresolved integration visibly separate from completed customer/media-partner behavior.

## Validation and delivery

Use Superpowers test-driven implementation for meaningful behavior: string/array errors, cancellation/fallbacks, audience payloads, token parsing, safe next handling, login failure propagation, refresh versus terminal expiry, verification outcomes and logout cleanup. Use mocks; never send real verification/reset emails or change accounts just to test.

The user explicitly requires newly introduced temporary tests and temporary test-only setup to be removed after validation and before pushing. Preserve existing tests. Record the executed checks and their results, acknowledge that temporary tests are not retained regression coverage, and run pnpm lint and pnpm typecheck after cleanup. Run browser checks for the auth states and routing with controlled data where available.

Do not push or claim live auth behavior has been verified merely because mocked checks pass. Document completed, partial and unresolved integration status accurately.

## Builder discretion

Choose small file boundaries, existing motion tools, safe Auth.js error representation and exact transient-state timing after inspecting the owning code and installed docs. Avoid new dependencies, extra route handlers or abstractions unless a concrete requirement demands them. Resolve implementation uncertainty through source inspection; surface genuine backend contract gaps rather than fabricate behavior.
