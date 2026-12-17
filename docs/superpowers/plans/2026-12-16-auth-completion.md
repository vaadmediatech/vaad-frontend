# Auth Completion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Finish shared auth and app adapters with safe destination restoration, useful errors, verification and logout.

**Architecture:** packages/auth owns flows and session policy; packages/api-client owns transport errors. Apps configure their audience, routes and auth instance. Keep admin invitation/password creation and its post-verification sequence unresolved.

**Tech Stack:** Installed Next.js, Auth.js v5 beta, React Query, React Hook Form, Zod, Axios, nuqs, existing Motion and shadcn UI.

**Spec:** docs/superpowers/specs/2026-12-16-auth-completion-design.md

## Global Constraints

- Read AGENTS.md and installed Next.js docs before implementation; preserve existing user edits and route moves.
- Use nuqs for client token/next parameters, existing AppProviders/NuqsAdapter and Suspense fallbacks using Loading.
- Active links use token alone; legacy Base64 decoder stays disconnected.
- No real emails, account mutations or invented endpoints for testing. No business onboarding or dashboard construction.
- Reuse existing schemas, countdown, password criteria, error provider and typed routes.
- Newly introduced tests and test-only setup are temporary: remove after successful validation and before push; retain existing tests.
- Run pnpm lint and pnpm typecheck after cleanup. Do not push as part of planning.

## Review Focus

- Encoded external destinations and auth loops must fall back safely: Task 2.
- Temporary renewal failures must not destroy recoverable sessions: Task 5.
- Single-use verification must not exchange twice on remount: Task 4.
- Pending requests must not restore private cache after logout: Task 6.
- Token-only expired links have no email to resend to: Task 4.

## File responsibilities

Extend existing API error, signup, login, recovery, session and refresh files. Add focused shared modules only for destination validation, link parsing, verification, session guards, route protection and logout. Keep public exports in existing client/server barrels. App auth.ts, proxy.ts, auth route pages and providers remain adapters. TeamInviteForm remains app-specific and unconnected to an invented backend operation.

## Task 1: API errors and signup contracts

**Files:** packages/api-client/src/errors/{api-error,normalize-api-error}.ts; packages/auth/src/{api/sign-up.ts,schemas/sign-up.ts,components/sign-up-form.tsx}; temporary packages/api-client/src/errors/auth-errors.test.ts and packages/auth/src/api/sign-up.test.ts.

**Interfaces:** ApiError keeps its existing constructor arguments compatible and exposes readonly messages: string[]. createSignUpApi keeps its audience configuration; its request mapper sends explicit audience DTO fields. Infer flow values from schemas.

- [x] Read test-driven-development skill and current test/tool availability. Use a temporary runner without adding permanent dependencies or changing the lockfile solely for tests.
- [x] Add failing checks: array messages preserve all strings and yield readable message; empty/malformed messages fall back; cancellation identity is preserved; customer payload contains phoneNumber/termsAndCondition; partner payload contains termsAndConditions and excludes phoneNumber/confirmPassword.
- [x] Run the focused checks and observe the expected failures before production edits.
- [x] Implement normalization and audience-specific mapping/validation; partner form does not demand phoneNumber. Keep shared password validation.
- [x] Rerun focused checks; expect all assertions to pass. Record command/results, remove temporary test artifacts before committing product changes.
- [x] Commit explicit changed paths with a scoped conventional message.

## Task 2: Safe destinations and auth-path alignment

**Files:** create packages/auth/src/lib/auth-destination.ts and lib/auth-link.ts; modify hooks/use-login.ts, components/login-form.tsx, recovery components, client/index.ts and apps/admin/auth.ts plus apps/admin/app/(auth)/auth/*/page.tsx. Temporary lib/auth-destination.test.ts and lib/auth-link.test.ts.

**Interfaces:** getAuthDestination(value: string | null | undefined, fallback: string, authPathPrefix: string): string; createLoginHref(loginPath: string, destination: string): string; legacy decodeVerificationData(value: string): { token: string; email: string } | null. Active query reads use nuqs parseAsString; validate token with a schema before exchange.

- [x] Write failing assertions: /settings?tab=security survives; absent/external/protocol-relative/backslash/control-character/encoded external/auth-loop destinations fall back; malformed Base64 returns null; legacy decoder is not called by active token flow.
- [x] Run focused checks and observe failure.
- [x] Implement canonical destination validation and link construction. Update /login and /forgot-password references to /auth paths; validate next immediately before navigation. Preserve next through in-browser auth links; do not assume it exists in backend-generated emails.
- [x] Use nuqs for next in login/recovery and token in reset; keep URL fragments limitation documented. Replace login mutation's fixed success destination with the validated destination while retaining configured fallback.
- [x] Regenerate route types using pnpm --filter admin exec next typegen, run focused checks and inspect route references. Remove temporary artifacts and commit explicit product paths.

## Task 3: Login failure categories

**Files:** packages/auth/src/server/providers/credentials.ts, hooks/use-login.ts and existing login types; add focused server/login-error.ts only if needed. Temporary server/login-error.test.ts.

**Interfaces:** A controlled Auth.js-compatible failure code maps to safe user-facing messages and verification recovery. Preserve createCredentialsProvider and useLogin entry points; extend their options only where required by next/recovery navigation.

- [x] Inspect installed Auth.js credentials-error behavior before choosing its supported representation.
- [x] Write and run failing checks for wrong credentials, explicit verification-required response, unavailable account, transport failure and unknown 403; unknown 403 must not become verification-required.
- [x] Implement the controlled mapping across authorize/signIn, retaining one notification and rejected mutation semantics. Do not expose raw internal errors or pretend HTTP status alone identifies a business condition.
- [x] Run checks through the mocked signIn/provider boundary, remove temporary artifacts, commit explicit paths.

## Task 4: Verification, resend and automatic states

**Files:** extend server/auth-api.ts, server/providers/credentials.ts and backend-session schema reuse; create api/email-verification.ts, hooks/use-email-verification.ts, hooks/use-resend-verification.ts, components/email-verification.tsx, lib/auth-link.ts as needed; extend constants/query-keys.ts, components/email-confirmation.tsx, components/sign-up-form.tsx and public barrels. Temporary verification-flow.test.ts in packages/auth/src/hooks.

**Interfaces:** createAuthApi gains verifyEmail(input: { token: string }): Promise<BackendSession>. Verification credentials entry point validates token on the server, calls backend and maps only server-validated session data. Resend API accepts { email: string } for users/media-partners. Verification UI accepts audience, safe default destination and login/recovery links; admin invitation flow stays explicitly pending.

- [x] Read animation/composition/React skills and owning installed docs before implementation. Choose focused component boundaries, not a multi-mode form framework.
- [x] Add failing checks for invalid/missing token, successful exchange/session creation, rejected token, recoverable transport failure, duplicate mount/exchange, and resend requiring entered email when the link supplies none. Verify browser-supplied token pairs/profile cannot bypass backend validation.
- [x] Run checks and observe expected failures.
- [x] Implement server-controlled token exchange using existing session parsing and callbacks. Keep verification single-use behavior in mind; no automatic mutation retry or naive effect that exchanges on every mount. Provide explicit Retry for uncertain transport outcomes.
- [x] Reuse Loading shimmer and Logo in the existing open auth layout. Derive request states from the mutation; show verifying, brief confirmed success and opening destination. Implement reduced-motion behavior; avoid fake setup work. Wire signup resend and login verification-recovery entry with existing email schema/countdown.
- [x] Add thin /auth/verify-email adapters only for supported active flows; keep admin post-verification integration clearly deferred. Check success, recovery and responsive states with mocked data, remove temporary artifacts and commit explicit paths.

## Task 5: Shared session guards, Proxy and expiry recovery

**Files:** create packages/auth/src/server/session-guard.ts and server/auth-proxy.ts; extend server/index.ts, client/create-authenticated-api-client.ts, types/index.ts and existing refresh/session logic where necessary; create apps/admin/proxy.ts; modify apps/admin/features/location/actions.ts and app/providers.tsx only as needed. Temporary server/session-guard.test.ts and client/session-recovery.test.ts.

**Interfaces:** Shared session assessment differentiates authenticated, renewable, expired and unavailable states. Shared Proxy adapter consumes the app auth reader, public-route policy, login path and default destination. Shared server guard validates audience and usable session for the operation. Client expiry callback preserves current destination using Task 2 helpers without hardcoding browser globals into API transport.

- [x] Inspect installed Proxy/authentication docs and current refresh callbacks; avoid renewal where replacement cookies cannot be persisted.
- [x] Add failing checks: unauthenticated settings request preserves query; public routes/Auth.js endpoints/assets do not loop; valid refresh avoids login; terminal expiry goes to login with next; transient renewal failure remains recoverable; location actions reject unusable/wrong-audience sessions.
- [x] Run checks and observe failures.
- [x] Implement shared policy with thin app configuration. Route renewable sessions through a cookie-persisting existing session mechanism rather than checking only cookie presence or rotating tokens in read-only server reads. Extend existing location guards.
- [x] Verify direct protected-operation requests are denied independently of page redirects. Run checks and admin route typegen; remove temporary artifacts and commit explicit paths.

## Task 6: Logout and private cache cleanup

**Files:** create packages/auth/src/hooks/use-logout.ts and focused components/logout-state.tsx if needed; export through client/index.ts; consume in apps/admin/components/dashboard/admin-dashboard.tsx. Reuse packages/ui/src/components/user-dropdown.tsx API, extending only if required. Temporary hooks/use-logout.test.ts.

**Interfaces:** useLogout({ loginHref }): { logout: () => Promise<void>; isPending: boolean }; loginHref is typed. Hook uses existing QueryClient and Auth.js signOut. Product UI renders existing Loading with Logging out… while pending.

- [x] Write/run failing assertions: pending feedback is immediate, repeat click is ignored, pending queries cancel before private cache clearing, late responses cannot repopulate visible user data, successful logout replaces location without next, failure restores interaction and reports once.
- [x] Implement the flow and connect the actual admin logout action. Keep query cleanup scoped to user-specific data where distinguishable; clear the isolated app cache when all queries are private. Do not fabricate backend revocation.
- [x] Run focused tests and mocked browser logout checks; remove temporary artifacts and commit explicit paths.

## Task 7: Web/partners auth adapters and final validation

**Files:** apps/web and apps/partners auth.ts, proxy.ts, app/providers.tsx, app/api/auth/[...nextauth]/route.ts and app/auth/{login,sign-up,forgot-password,reset-password,verify-email}/page.tsx plus auth layout adapters; existing app/layout.tsx, env.ts and package.json only for actual missing integration dependencies. Update packages/auth/README.md, packages/api-client/README.md and auth portions of docs/api.md accurately.

**Interfaces:** Reuse Tasks 2–6 exports; app audiences are users/media-partners with distinct existing app IDs/cookies. Reuse AppProviders/NuqsAdapter; no new Google provider or business onboarding. Default destinations must be existing pages, with unsupported domain setup left out.

- [x] Inspect each app's config and env schemas, extend existing @t3-oss/env-nextjs schemas for required auth configuration. Follow admin adapter patterns with audience-specific values; do not invent missing environment values.
- [x] Write and run temporary mocked integration checks for app cookie/audience isolation, next restoration after login, partner signup shape, token-only reset and verification, and public auth routing. Implement the thin adapters and rerun checks.
- [x] Browser-check available apps at mobile and desktop sizes: shimmer/success/retry/recovery, typed navigation, expired session and logout. Use controlled mocks only; record any environment limitation separately from implemented behavior.
- [x] Remove every newly introduced temporary test and test-only dependency/configuration; preserve existing tests. Check git diff for user-edit preservation and accidental generated files.
- [x] Run next typegen per integrated app, pnpm lint and pnpm typecheck. Fix actual errors and rerun only affected checks, then full required checks after final edits.
- [x] Review the branch against the approved spec using requesting-code-review and verification-before-completion skills. Commit only reviewed product/documentation paths. Report implemented, partial/unresolved and verified status; keep admin invitation/password creation unresolved. No push without user authorization.

## Execution handoff

Recommended: native execution in this chat because the shared session, routing and verification interfaces are closely coupled. Independent review follows the completed change. User may choose subagent-driven task implementation instead. Read both this plan and the approved spec before execution; apply worktree and execution skills at that point, preserving current user changes.

## Execution result

Implemented on the existing feat/auth-setup branch. The user requested that later
work remain uncommitted for review; no push was made. Early task commits precede
that request. Existing user route moves were preserved.

Validation: 20 temporary behavioral tests passed (77 assertions). Local synthetic
backend/browser checks covered destination restoration (including encoded spaces
and an error query), verification success/recovery/retry, public signup differences,
token-only reset rendering, session renewal and logout loading/no-next behavior.
No real accounts or emails were used. Temporary tests and test-only setup were
removed after validation as requested; no permanent regression coverage was added.

Independent review identified verification retry-on-mount, stale provider renewal,
logout-response validation, Auth.js callback-query interpretation, redirect query
encoding and transient-session error handling. The fixes were validated with the
focused checks and browser retests. Admin invitation/password creation, final admin
post-verification behavior and live token-only compatibility remain unresolved as
agreed. Cross-process single-use exchange requires backend idempotency support.

Required pnpm lint and pnpm typecheck passed. Newly integrated web/partners apps
require AUTH_SECRET and NEXT_PUBLIC_API_URL; examples are included. App-local
AGENTS.md files were generated by the installed Next.js dev server and retained.
