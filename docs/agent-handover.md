# VAAD frontend: deep context handover

This guide helps the next engineer or agent build an accurate model of the
repository before making changes. It is an entry point, not a replacement for
the repository rules or the owning feature's source. Read the linked files and
confirm the current Git state before acting; implementation and local state can
change after this snapshot.

## Mandatory source review before implementation

This handover is an index and historical aid, not evidence that the current
code implements what it describes. Do not answer an onboarding request by
summarizing this document or repeating its architecture tables. Read the
referenced source and report conclusions from what the current code actually
does. For a feature task, complete the relevant review below before designing
or editing; for a general codebase orientation, review every listed area.

1. **Establish current state.** Read all applicable `AGENTS.md` files, inspect
   `git status`, branch, recent commits, and requested PR state. Preserve dirty,
   untracked, and generated files unless the user explicitly assigns them.
2. **Walk the app.** Enumerate the owning app's routes and feature folders.
   Read its layout/provider tree, route and loading/error boundaries, `auth.ts`,
   `proxy.ts`, `env.ts`, API adapters, app README, and relevant `.env.example`
   variable names. Read nested guidance before touching that area.
3. **Trace the owning feature end to end.** Start at the route and follow its
   rendered component through forms and runtime schema, query/mutation hook,
   query keys, service, endpoint, API client, response typing/validation, and
   success/error/loading/empty UI. Follow related components and helpers far
   enough to know which existing behavior the proposed change can reuse.
4. **Inspect shared code before adding anything.** Read the relevant package
   README, `package.json` exports, public entry point, and implementation of
   candidate helpers/components. Search existing imports and usages across
   consumers. Reuse an existing utility when it fits; do not create a second
   helper, schema, component, or contract based only on a handover description.
5. **Verify integrations and boundaries.** Trace requests through caller,
   transport, endpoint and response handling. Check current backend Swagger at
   [the API reference](api.md) when endpoint behavior matters. Distinguish
   confirmed behavior from inferred, mocked, placeholder, or unresolved flows.
   Inspect client/server boundaries and permissions where the flow crosses
   them.
6. **Inspect the UI pattern.** Read the design guide and inspect the supplied
   design (if any) plus at least one current screen with the same job. Follow
   its shared primitives, spacing, borders, responsive behavior and actions.
7. **Use current framework guidance.** For React/Next.js work, apply the
   required skills in the root rules. Before using a Next API, read the
   matching guide under the owning app's installed
   `node_modules/next/dist/docs/`.
8. **Then state the working model.** Briefly name the exact source files
   inspected, the established flow and reusable pieces, current user changes,
   and any contract or behavior uncertainty. Do not call the handover itself a
   codebase review. If context is still missing, continue inspecting before
   implementation rather than inventing a parallel pattern.

## Start here (index only)

1. Read the root [AGENTS.md](../AGENTS.md) first. It defines ownership, coding,
   design, state, API, security and delivery rules.
2. Read the app-specific instructions before touching an app:
   [web](../apps/web/AGENTS.md), [admin](../apps/admin/AGENTS.md). No
   `apps/partners/AGENTS.md` was present at the time of this handover; continue
   to follow the root rules and the partners README.
3. Read [the root README](../README.md),
   [architecture guide](architecture.md),
   [design tokens guide](design-tokens.md), and the README for the owning app
   and package.
4. Inspect the target route and feature end to end before editing. Do not infer
   that an implemented route means its API integration is complete.
5. Check `git status`, current branch, recent commits, and PR state. Preserve
   existing user changes and generated files unless the task explicitly owns
   them.

## Repository shape

This is a pnpm/Turborepo monorepo. It has three applications under `apps/` and
shared packages under `packages/`. Apps own routes, audience configuration,
environment validation, and app-specific workflows. Shared packages expose
their public entry points through `package.json` exports and must not import
from apps.

| Area            | What it owns                                                                                                             | Start reading                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web`      | Public marketing site, customer authentication, cart, checkout, customer dashboard, Sanity Studio                        | [app README](../apps/web/README.md), [features](../apps/web/features), [env](../apps/web/env.ts), [auth](../apps/web/auth.ts)         |
| `apps/admin`    | Internal dashboard, board inventory and discounts, bookings, customers, media partners, services, transactions, settings | [app README](../apps/admin/README.md), [features](../apps/admin/features), [env](../apps/admin/env.ts), [auth](../apps/admin/auth.ts) |
| `apps/partners` | Media partner signup, login, account recovery and a protected workspace entry point                                      | [app README](../apps/partners/README.md), [env](../apps/partners/env.ts), [auth](../apps/partners/auth.ts)                            |
| `packages/*`    | Shared auth, API transport, UI, location, domain types and supporting utilities                                          | Package catalog below and each package README/source entry point                                                                      |

App Router route files should stay thin. Feature-owned code belongs in
`apps/<app>/features/<feature>`. A typical feature has route adapters in
`app/`, UI in `features/<feature>/components`, query hooks in `hooks/queries`,
mutations in `hooks/mutations`, and API calls/endpoints/schemas in that same
feature. Use the existing structure rather than creating a parallel abstraction.

### Workspace commands

Use Node 26.15.0 (`.nvmrc`) and pnpm 11.25.0. Install at the root with
`pnpm install --frozen-lockfile`. Main app URLs are web `localhost:3000`, admin
`localhost:3001`, and partners `localhost:3002`.

```sh
pnpm dev:web
pnpm dev:admin
pnpm dev:partners
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

App-specific checks can use `pnpm --filter web ...`, `admin`, or `partners`.
Web `dev` and `build` run Sanity TypeGen first. Do not run tests or add tests
unless the user asks; the root AGENTS file explicitly says not to run tests
otherwise. Root delivery guidance does require lint and typecheck after code
changes. `format:check` runs Prettier over the repo; `.prettierignore` excludes
local `.superpowers/` notes so workstation-only workflow files do not fail the
project check.

## Application map

### Web

The root layout is `apps/web/app/(site)/layout.tsx`; the marketing layout adds
the site header and footer. Route groups distinguish the public site, auth,
intercepted cart/login modals, and Sanity Studio. The sitemap and robots route
are at `apps/web/app/sitemap.ts` and `apps/web/app/robots.ts`.

Feature directories include `about`, `auth`, `billboards`, `blog`, `cart`,
`checkout`, `dashboard`, `home`, `legal`, `marketing`, and `newsletter`. Use
feature source as the truth for integration status. `apps/web/README.md` has
older wording that describes the homepage as a starter screen; verify the
current route implementation before relying on that statement.

Sanity config, schemas, GROQ queries and generated types live under
`apps/web/sanity/`. Read the app README's Sanity section before modifying
content models or generated output. Web server/client API adapters are
`apps/web/lib/api-server.ts` and `apps/web/lib/api.ts`. The server adapter has
both authenticated request-scoped clients and public clients; native fetch is
also available for server reads that need Next cache options.

### Admin

The dashboard shell is mounted by `apps/admin/app/(dashboard)/layout.tsx` and
implemented in `apps/admin/components/dashboard/admin-dashboard.tsx`. Major
feature folders are `auth`, `boards`, `bookings`, `command-palette`,
`customers`, `expenses`, `location`, `media-partners`, `overview`,
`permission`, `services`, `settings`, `subscriptions`, `transactions`, and
`watch-boards`.

Permission behavior is owned by `features/permission`: route requirements are
derived from navigation metadata, the permission provider supplies a shared
checker, and `PermissionRouteBoundary` controls direct route content. The
sidebar is filtered after profile permissions load successfully. If the
profile request is pending or errors, navigation stays visible while route
content shows the loading/error behavior. Preserve that distinction: a failed
profile fetch is not proof that an account has no grants, and the backend is
still authoritative for protected operations.

The admin API client is `apps/admin/lib/api.ts`; feature endpoints and request
functions remain with the feature that uses them. The overview dashboard has
independent React Query sections; follow one section from its component to its
query hook and feature service when learning the pattern. Board creation is
another useful example, including its mutation and user-scoped draft store.

### Partners

The partners app has app-owned Auth.js and route policy, shared auth forms, and
a protected workspace entry page. Its current root page says the workspace is
ready for implementation. Do not describe or build partner workspace features
as already implemented without checking the current app source.

## Shared package catalog

All package READMEs are under `packages/<name>/README.md` where present. Also
inspect each `package.json` export map: consumers should import public
subpaths, not reach into package internals.

| Package                   | Responsibility and entry point                                                                                                                                                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@vaad/api-client`        | Axios transport, auth interceptors, normalized `ApiError`, safe-read refresh retry and upload helper. Start at `src/index.ts`, `src/create-api-client.ts`, `src/interceptors/authentication.ts`. It owns transport, not feature endpoint contracts. |
| `@vaad/assets`            | Shared brand icons and images. Start at `src/icons/index.ts` and `src/images/index.ts`; auth artwork remains in `@vaad/auth`.                                                                                                                       |
| `@vaad/auth`              | Shared Auth.js configuration, forms, schemas, token/session recovery and client/server helpers. Public exports are separated into `@vaad/auth/client`, `/server`, `/types`, `/schemas`, etc. Read its README and the auth flow section below.       |
| `@vaad/billboards`        | Shared public billboard endpoint constants, contracts and transport-accepting API functions. Start at `src/index.ts`; caller supplies the API client so apps retain auth policy.                                                                    |
| `@vaad/constants`         | Runtime app identifier list (`APP_IDS`). Keep app IDs here; feature constants stay with their feature.                                                                                                                                              |
| `@vaad/eslint-config`     | Shared flat ESLint configs for base JS/TS, Next, internal React, and shadcn usage. App `eslint.config.js` composes them.                                                                                                                            |
| `@vaad/hooks`             | Shared client behavior for multi-step forms, file preview/upload and reset. Its upload provider accepts a transport; it does not own API credentials.                                                                                               |
| `@vaad/lib`               | Focused date, formatting, download, file and validation utilities. Check its README for timezone/date parsing semantics before replacing a helper.                                                                                                  |
| `@vaad/location`          | Shared location schemas, search/map components and provider contracts. Geoapify implementation is server-only; caller keeps credentials server-side. Maps preserve renderer attribution and are read-only unless editing is explicitly enabled.     |
| `@vaad/providers`         | App provider composition, query client and shared Poppins font. `AppProviders` mounts React Query, toast, nuqs, tooltip and top-loader; each app adds its own session provider as needed.                                                           |
| `@vaad/seo`               | Shared Next metadata helpers. App layouts/pages provide titles, canonical/site URL context and index policy. Admin metadata is no-index.                                                                                                            |
| `@vaad/types`             | Type-only cross-app/backend contracts. Runtime schemas belong with the feature or integration. Use generated/authoritative types where available.                                                                                                   |
| `@vaad/typescript-config` | Shared strict TypeScript configs (`base`, `nextjs`, `react-library`). Consumer owns its includes/aliases.                                                                                                                                           |
| `@vaad/ui`                | Shared UI primitives, dashboard, data table, toast, command palette, styles/tokens and reusable UI hooks. Import exported component subpaths.                                                                                                       |

External versions are centrally cataloged in `pnpm-workspace.yaml`. Add a
dependency to the workspace that imports it, use `workspace:*` for internal
packages, and commit the lockfile. Avoid package-to-app imports and avoid
extracting shared APIs before a real overlap between consumers exists.

## Authentication, credentials and request flow

Each app has `auth.ts`, `proxy.ts`, `env.ts`, and a mounted Auth.js route. All
three use `createAuth` from `@vaad/auth/server`, but choose different audiences:

| App      | Auth audience    | Signup   | Login         |
| -------- | ---------------- | -------- | ------------- |
| Web      | `users`          | enabled  | `/auth/login` |
| Admin    | `admins`         | disabled | `/auth/login` |
| Partners | `media-partners` | enabled  | `/auth/login` |

The shared server flow is approximately:

1. `createAuth` builds audience-specific login/refresh API calls in
   `packages/auth/src/server/auth-api.ts`.
2. The backend response is parsed with `backendSessionSchema`; token expiry is
   derived from the tokens. Do not use an unvalidated auth response shape.
3. Auth.js stores the JWT in app-specific cookies. The refresh token remains
   server-side in the encrypted cookie; the public session exposes the access
   token and minimal user data needed by client transport/UI.
4. `createAuthProxy` applies each app's route policy. Authenticated sessions
   pass; expired sessions go to login; renewable/unavailable sessions go to
   renewal. Proxy protection is not a replacement for server-operation checks.
5. Protected server actions/handlers should call `requireAuthSession` and
   backend authorization must still enforce permissions.
6. `createAuthenticatedApiClient` connects session reads/renewal to
   `@vaad/api-client`. The transport restricts authenticated requests to its
   configured origin, shares concurrent refresh work in-process, and retries
   GET/HEAD/OPTIONS once. Mutations need explicit replay opt-in.

Important auth limits documented in `packages/auth/README.md`: refresh
coordination is process-local, not cross-instance; no backend token revocation
endpoint is integrated; admin invitations/recipient password/session entry
remain unresolved; Google auth is optional and not configured by default. The
active email verification contract is token-only, while published Swagger may
still differ. Verify the backend contract before changing these flows.

Never log passwords, tokens, raw auth responses, or request configuration.
Keep server package exports out of client modules. Avoid copying credentials to
`NEXT_PUBLIC_*` variables or serializing them into client props. Do not use
real user accounts, send email, or change account state to test without clear
authorization.

## Environment and external keys

Only variable names are listed here; never copy secret values into this file,
issues, commits, or logs. Per-app schemas in `env.ts` are the source of runtime
validation. Compare them to each `.env.example` and deployment settings when
changing configuration.

| Variable                                                                                        | Scope/use                                                                                                                    |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `AUTH_SECRET`                                                                                   | Server-only, unique per app, minimum 32 characters.                                                                          |
| `AUTH_TRUST_HOST`                                                                               | Optional Auth.js host trust switch, commonly enabled in local/proxy deployments.                                             |
| `NEXT_PUBLIC_API_URL`                                                                           | Browser-visible API base URL; validated as URL in app schemas. Verify which backend environment is intended before using it. |
| `NEXT_PUBLIC_SITE_URL`                                                                          | Browser-visible canonical site URL used by SEO metadata and robots/sitemap. Required by current web/admin/partners schemas.  |
| `GEOAPIFY_API_KEY`                                                                              | Admin server-only key for location search/reverse lookup. Keep calls behind the admin location server actions.               |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity project configuration used by web. Values are public configuration, not credentials.                                  |
| `SANITY_REVALIDATE_SECRET`                                                                      | Optional server-only webhook secret validated by web; used by the Sanity revalidation route.                                 |

CI uses placeholders and generated secrets for builds; that is not a production
configuration source. App `.env.local` files should remain local. `NEXT_PUBLIC_`
means bundled for the browser and must never contain a private credential.

## State, API, validation and UI conventions

- React Query owns server data. Give independent dashboard sections their own
  query/error/loading/empty states. Do not mirror query results into Zustand.
- Use nuqs for URL-backed pagination/filter/search state. Use Zustand only for
  client state that needs shared persistence beyond the existing mechanisms.
- Put API endpoints, service calls, schemas and query keys in the owning
  feature. The shared API client handles transport and normalized errors only.
- Trace the actual caller → API client → endpoint/response → runtime schema →
  UI before diagnosing backend vs. parsing vs. transport errors. Preserve
  rejected requests and avoid duplicate toast notifications.
- Reuse shared DataTable, Select, form Field, dialogs, button variants, loading,
  empty and error states. Follow design tokens and inspect a similar existing
  screen before changing structure.
- Keep route files thin. Type app routes with Next's `Route` types and validate
  redirect destinations before navigation.
- Keep enums/constants that represent one domain meaning in one owning source
  of truth; derive TS types from schemas and do not repeat contracts at each
  layer.

## CSS and design-system context

The shared Tailwind stylesheet is `packages/ui/src/styles/globals.css`; apps
import `@vaad/ui/globals.css` from their root layout. Tokens and component
variants belong to `packages/ui`. `@tailwindcss/typography` is registered in
that shared stylesheet, while `image.css` is still imported there for image
loading styles.

A recent browser issue was caused by the web site layout loading a second
web-only CSS file that imported Tailwind again. The extra preflight reset
semantic border colors to `currentcolor`, producing unexpected dark borders.
The duplicate import was removed; do not re-add `@import "tailwindcss"` to an
app content stylesheet. If border appearance regresses, inspect computed styles
and import order before adding one-off border overrides.

Read [design-tokens.md](design-tokens.md) and inspect
`packages/ui/src/styles/tokens.css`, `globals.css`, `image.css`, and
`figma-tokens.json`. The apps use Poppins and semantic roles such as
`border-border`, `bg-muted`, `text-primary`, and component variants. Preserve
focus states and responsive behavior.

## Current state snapshot

Last inspected at commit `ec9e914` on branch `feat/web-cart-seo-metadata`.
GitHub showed [PR #62](https://github.com/vaadmediatech/vaad-frontend/pull/62)
as **merged** into `dev`. That PR contains web metadata/icons/robots/sitemap,
cart stale-date/checkout safeguards, CSS reset cleanup, admin profile-error
navigation fallback, nested-route command palette matching, campaign-deployment
links, and formatting cleanup. Re-check GitHub and Git before relying on this.

The working tree had one local modification: `apps/web/.env.example`. Its
observed diff adds `NEXT_PUBLIC_SITE_URL=http://localhost:3000` and removes
comments/blank lines. Preserve and inspect this user-owned change; do not
discard or silently commit it without task authorization. There were no other
working-tree changes at the time checked.

Recent verification: `pnpm format:check`, `pnpm lint`, and `pnpm typecheck`
passed. Web and admin production builds passed before the latest formatting-only
change; partners build had passed earlier in the same work. Do not imply all
three builds were rerun after the formatting fix.

## Architecture note after source review

After completing the mandatory source review above, produce a short
architecture note when the user asks for codebase context or before a broad
feature whose ownership or integration is unclear. Answer these questions
with current file paths and observed evidence:

1. What are the three apps, their audiences, route policies, provider trees and
   active feature boundaries?
2. What does every shared package export, who imports it, and what must not
   cross its boundary? Derive this from each `package.json` plus source entry
   points, not names alone.
3. Trace one authenticated request and one public request all the way through
   caller, client, endpoint, response typing/validation, and UI behavior.
4. Explain the Auth.js cookie/session/refresh lifecycle, permission checks and
   the places the backend remains authoritative.
5. Inventory public env variable names versus server-only keys without
   exposing values; compare app `env.ts` to `.env.example` and deployment/CI.
6. Identify what is implemented, placeholder, mock/demo-backed, or waiting on
   backend contracts. Confirm each claim in code or authoritative API docs.
7. Record current branch, PR state, dirty files, commands actually run and
   remaining uncertainties. Preserve all user changes.

Suggested traces: admin board creation (`app` route → feature component → form
schema → mutation → board service → authenticated API client), web billboard
details (route metadata/data → feature query/action → shared billboard/API
contract), and admin profile permissions (profile query → checker → navigation
filter/route boundary). These are examples for exploration, not assumptions
that other features use identical wiring.
