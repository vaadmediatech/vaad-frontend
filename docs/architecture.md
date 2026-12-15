# Shared code direction

This records VAAD's shared-code direction. The app/package skeletons exist;
auth flows, backend contracts, and real assets will be added during implementation.

## Apps and packages

Keep three independently deployable apps: `web` for marketing and the public
website, `admin` for internal operations, and `partners` for media partners.
A customer dashboard can become a fourth app if it needs that separation.

```text
apps/
  web/
  admin/
  partners/
packages/
  assets/
    src/images/         # Shared brand and cross-feature images
    src/icons/          # Shared SVG/icon components
  ui/                   # Reusable UI, hooks, and design tokens
  auth/                 # Shared authentication UI and session logic
  api-client/           # Shared HTTP client and error handling
  providers/            # Common React providers and font loading
  constants/            # Shared stable runtime values
  types/                # Shared backend/domain type contracts
  lib/                  # Focused shared helpers
  eslint-config/
  typescript-config/
```

Apps own routes, app-specific features, permissions, and configuration. Packages
expose reusable code through explicit exports; packages must not import apps.

## Assets and UI ownership

- Put VAAD logos and images shared across unrelated features in `@vaad/assets`,
  under `src/images` or `src/icons`.
  Use this package for brand assets rather than a separate `brand` package.
- Keep auth-specific artwork in `@vaad/auth/assets/images` or `@vaad/auth/assets/icons`, even when all three apps
  display it through the shared auth flow. Keep app-only images in their app.
- Put reusable buttons, inputs, dialogs, cards, hooks, and theme tokens in
  `@vaad/ui`. Keep feature-specific components with their feature.
- Export logos as reusable SVG components and images through explicit asset
  exports/static imports supported by the app's bundler. A shared package's
  `public` folder is not automatically served by each app.

Share by responsibility: an image does not need moving to the general assets
package merely because multiple apps consume the feature that owns it.

## Authentication

`@vaad/auth` owns the shared auth shell, forms, validation, verification/reset
flows, auth artwork, and session helpers. Separate client and server exports so
server-only code and credentials cannot enter browser bundles.

Each app keeps thin route/action adapters and supplies its copy, enabled flows,
approved redirect destinations, and required audience/permissions. Reuse the
flow without forcing admin registration and partner onboarding to be identical.

Prefer server-managed sessions with backend tokens kept server-side and an
opaque HttpOnly, Secure cookie in the browser. Cookie policy, CSRF protection,
and backend integration must be finalized when implementing auth. Do not use
localStorage as the session-token store. Shared providers/hooks expose session
state to the UI; server-side checks protect data and mutations.

Start with app-scoped sessions. Signing in once across all apps is a separate
SSO decision, not something sharing a package provides automatically.

## API client and providers

`@vaad/api-client` owns the common request configuration and error handling,
whether using Axios or fetch. Create authenticated server clients per request;
never store a user's credentials in shared server globals.

`@vaad/providers` composes React Query, nuqs, TooltipProvider, and TopLoader,
with Devtools enabled only in development. All apps are light-only; there is no
theme provider or dark-mode toggle. Add auth and notifications when those
features are integrated. Provider
implementations stay with their owning packages. Apps wrap this composition
with app-specific providers; route-only providers stay near their routes.

Each app has its own provider instances. Create React Query clients with the
appropriate client/SSR lifetime, never as a server singleton shared by users.
Clear user-specific cached data when signing out or switching accounts.

## Dependencies

Declare each dependency in the app or package that imports it. Apps consuming
`@vaad/ui` do not also declare UI-only dependencies unless they import those
libraries directly. Keep repository-wide tooling at the root and run
`pnpm install` from the root.

Use `workspace:*` for internal packages and `catalog:` for shared external
libraries. The default `catalog` in `pnpm-workspace.yaml` owns their version
requirements. Next, React, and React DOM are pinned to the existing exact versions;
React and React DOM move together. Reusable React packages declare compatible
peers, while apps declare their framework dependencies. Catalogs centralize
versions, not application state, and do not force unrelated transitive dependencies
to a different major. Separate named catalogs are reserved for intentional staged
major-version migrations; do not add overrides just to hide peer conflicts.

The current catalog includes nuqs, TanStack Query/Table/Pacer, TanStack Devtools
and the Query panel, Axios, Zustand, T3 Env, React Hook Form, its Zod resolver,
and Zod. Axios belongs to `api-client`; common providers own their direct imports
and development tools; apps declare the feature libraries they will use. Env
schemas remain per app. Form libraries are also available to the auth package.
Use Query for server state, nuqs for URL state, and Zustand for client UI state;
do not copy the same data into all three.

Add dependencies with `pnpm --filter <consumer> add <package>@catalog:` after
adding its version to the catalog. To update a shared version, edit the catalog,
run `pnpm install`, and commit the lockfile. Run `pnpm dev` for all apps, or
`pnpm dev:web`, `pnpm dev:admin`, and `pnpm dev:partners` individually (ports
3000, 3001, and 3002). Auth is a scaffold; the generic providers are wired in.

Keep shared backend types in `@vaad/types` (prefer generated contracts when the
backend supplies a schema), runtime constants in `@vaad/constants`, and small
cross-feature helpers in `@vaad/lib`. Feature-specific code stays with its feature.

Catalog reference: [pnpm catalogs](https://pnpm.io/catalogs).

## Editor imports

Workspace editor settings enable package auto-import scanning explicitly rather
than relying on TypeScript's dependency-count heuristic. Use the workspace
TypeScript SDK so editor suggestions match the installed compiler. Shared symbols
should be suggested through package exports, such as
`@vaad/ui/components/input`; do not add source-path aliases or a large barrel
module just to make imports appear. Empty package entrypoints have no symbols
to suggest until real exports are added.

Tailwind IntelliSense explicitly maps `packages/ui/src/styles/globals.css` to
app and package source files. The editor recognizes class strings in `cn`, `cva`,
and the other configured class helpers, using the shared theme for suggestions.
The Tailwind CSS IntelliSense extension is included in workspace recommendations.
