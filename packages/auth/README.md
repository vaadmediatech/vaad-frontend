# @vaad/auth

Shared authentication forms, Auth.js configuration and session recovery for the web, admin and media partner apps. Each app configures its own audience, cookies and route policy.

## App integration

- Import `createAuth` and `createAuthProxy` from `@vaad/auth/server` in the app's server adapters. Mount the returned handlers under the app's Auth.js route and wrap the proxy policy with the app's `auth` helper.
- Import forms, session components and hooks from `@vaad/auth/client`. The app owns route files, copy, destinations and which flows are enabled.
- Configure `AUTH_SECRET` and `NEXT_PUBLIC_API_URL` in the consuming app. See its `.env.example` and `env.ts`. Keep server exports out of client modules.

See [admin auth](../../apps/admin/auth.ts) and [admin proxy](../../apps/admin/proxy.ts) for the app configuration.

## Account flows

Public signup supports users and media partners. The user payload includes `phoneNumber` and `termsAndCondition`; the partner payload uses `termsAndConditions`. Admin signup is disabled.

Public verification exchanges the URL's `token` through a server-side credentials provider and validates the response before establishing a session. Password reset sends the token and new password. Customer and partner verification resend uses an email form with a cooldown.

The active verification flow follows the token-only frontend/backend agreement. Published Swagger may still describe an email or Base64 link. Confirm the backend contract before changing link handling.

Admin invitation delivery, recipient password creation and session entry after admin verification remain unresolved. The admin verification page describes the pending integration. Google authentication is optional and no Google provider is configured by default.

## Sessions and recovery

Auth.js stores the session in app-specific cookies. Clients receive the access token and minimal session profile; the refresh token stays on the server. The [API client](../api-client/README.md) uses bearer authentication.

The app proxy redirects protected routes to login or `/auth/renew` according to session state. The internal `next` destination preserves the path and query through recovery and is validated before navigation. URL fragments are unavailable to the proxy.

Use `requireAuthSession` at protected server operations. A cookie-writing renewal adapter can be supplied for renewable sessions. Backend authorization remains necessary for each protected endpoint.

`createAuthenticatedApiClient` coordinates client session refresh. Writes require explicit opt-in for replay. `useLogout` cancels requests, clears the app query cache and ends the session. No backend token revocation endpoint is integrated.

Refresh coordination is process-local. Cross-instance rotation safety requires backend support or shared coordination.
