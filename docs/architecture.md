# VAAD frontend architecture

VAAD contains three Next.js applications and shared workspace packages. Apps own their routes, audience configuration and feature workflows. Packages expose reusable code through their package exports and do not import from apps.

## Applications

| App                          | Current responsibility                                                                                                                                               |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [web](../apps/web)           | Public marketing site, customer authentication, billboard discovery and checkout, customer dashboard, and Sanity content.                                            |
| [admin](../apps/admin)       | Internal operations dashboard, board and discount management, and routes for bookings, customers, media partners and transactions. Feature coverage varies by route. |
| [partners](../apps/partners) | Media partner authentication and a protected workspace entry point.                                                                                                  |

Each app owns its `auth.ts`, `proxy.ts`, environment schema and provider composition. Route files render feature components or adapt route parameters. Admin feature code lives in `apps/admin/features`, with the dashboard in `overview` and board workflows in `boards`.

The web app groups customer dashboard areas under `apps/web/features/dashboard`, with separate subfeatures for overview, bookings, notifications, payments, profile, transactions and watchlist. Public marketing and discovery features remain alongside that group at the top level. This is feature ownership structure; the App Router route group remains under `app/(site)/(dashboard)` and URLs are unchanged.

## Shared packages

| Package                                                                                        | Boundary                                                                            |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [ui](../packages/ui)                                                                           | UI primitives, dashboard layout, tables, UI hooks and Tailwind styles               |
| [auth](../packages/auth)                                                                       | Auth.js configuration, session handling, account forms and recovery                 |
| [api-client](../packages/api-client)                                                           | Axios transport, error normalization and optional bearer authentication             |
| [location](../packages/location)                                                               | Location schemas, search and map components, and server-side Geoapify integration   |
| [providers](../packages/providers)                                                             | React Query, nuqs, tooltip and toast composition, top loader and font configuration |
| [hooks](../packages/hooks)                                                                     | Shared form navigation, upload state and file preview behavior                      |
| [assets](../packages/assets)                                                                   | Brand assets shared across features                                                 |
| [billboards](../packages/billboards)                                                           | Shared public billboard endpoint contracts and transport-accepting API functions    |
| [seo](../packages/seo)                                                                         | Shared Next.js metadata helpers                                                     |
| [monitoring](../packages/monitoring)                                                           | Client and server monitoring entry points                                           |
| [types](../packages/types), [constants](../packages/constants), [lib](../packages/lib)         | Shared type contracts, runtime constants and focused utilities                      |
| [eslint-config](../packages/eslint-config), [typescript-config](../packages/typescript-config) | Workspace tooling configuration                                                     |

Feature UI stays with its feature unless a shared package owns the domain behavior. Auth artwork belongs to auth even when several apps display it. App only assets stay in the app. Shared images are imported through package exports; a package's `public` directory is not automatically served by an app.

## Design system

The UI package owns shared Tailwind tokens, semantic color mappings and component variants. Apps import the shared stylesheet in their root layouts and load Poppins through the providers package. Feature components use these styles and compose shared UI primitives.

The [design system guide](design-tokens.md) explains the mappings, Figma differences and control sizes.

## Authentication and requests

Each app configures an audience with `createAuth`: users for web, admins for admin and media partners for partners. Auth.js manages app specific session cookies. The client session exposes the access token; the refresh token stays on the server.

The app proxy applies its route policy and redirects to login or session recovery when necessary. Protected server operations also check the session with `requireAuthSession`. Backend authorization remains the backend's responsibility.

Admin feature requests use the app's authenticated API client. The auth package supplies session and refresh callbacks to the transport. The transport attaches bearer credentials, normalizes errors and can retry a safe read once after refresh. Write replay requires explicit opt-in. Create clients with user credentials per server request.

See [auth](../packages/auth/README.md) and [API client](../packages/api-client/README.md) for recovery behavior and integration limits. Check the [backend API reference](api.md) for endpoint contracts.

## Feature data flow

A typical admin feature connects its route to a feature component, a React Query hook, and a feature service that calls the app's API client. Endpoint paths and request functions live with the feature. Query keys are shared within the feature so mutations can invalidate related data.

For example, the [board creation mutation](../apps/admin/features/boards/hooks/mutations/use-create-board.ts) calls the [board service](../apps/admin/features/boards/services/api/board.ts) and invalidates board queries on success. Board drafts use a [user scoped store](../apps/admin/features/boards/store/board-draft.ts) backed by local storage. The web app groups its customer dashboard areas under `apps/web/features/dashboard`; its [customer overview](../apps/web/features/dashboard/overview/components/customer-dashboard-overview.tsx) composes independent section queries. The campaign reminder stores only client UI dismissal and snooze state in Zustand.

React Query owns server data. nuqs holds URL state such as pagination and filters. Zustand is available for client state that needs sharing or persistence. Dashboard sections query independently so a failed section can show its own error state.

## External providers

Location search illustrates the server boundary. The [admin adapter](../apps/admin/features/location/actions.ts) checks the session and calls the server only Geoapify implementation with the app's private key. The implementation validates input and normalizes results for the shared location components.

Map rendering is independently replaceable. The default MapLibre renderer loads map styles from OpenFreeMap. Provider attribution is passed to the map control. See [location usage](../packages/location/README.md).

## Configuration and dependencies

Apps validate environment variables in their own `env.ts` using T3 Env. Private keys stay on the server. See each app's `.env.example` for local configuration.

Declare dependencies in the workspace that imports them. Internal packages use `workspace:*`; shared external versions use the catalog in [pnpm-workspace.yaml](../pnpm-workspace.yaml). Install from the repository root and commit the lockfile when dependencies change.

The [root README](../README.md) covers local commands and release workflow.
