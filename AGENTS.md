<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

After making changes, run `pnpm lint` and `pnpm typecheck` and fix errors.

## Code structure and reuse

- Before writing code, inspect the owning feature and shared packages for an existing component, hook, schema, generated type, API helper or utility. Reuse or extend it before introducing another implementation.
- Keep code small, readable and easy for another developer to debug. Give each file a clear responsibility and use names that describe its actual purpose and flow (for example, `loginSchema`, not a generic `credentialsSchema`). Avoid speculative abstractions and unnecessary wiring.
- Keep shared authentication forms, schemas, API functions and mutations in `packages/auth`. Keep app-specific flows, such as admin team invitations, in that app’s `features/auth` folder. Route files should be thin adapters.
- Infer types from schemas and reuse generated contracts with `Pick`/`Omit` when appropriate. Do not redeclare an existing shape. Colocate and export UI props in their component file, following the existing shadcn convention; keep domain contracts separate when useful.
- Use shadcn components and the existing design tokens. All forms use React Hook Form, schema validation and shadcn Field components. Reuse PasswordInput, LoadingButton, Loading, Logo, Countdown and navigation components instead of rebuilding them. Use button variants for button/link styling.
- Extract reusable behavior into a hook or utility and reusable presentation into a component. Timer formatting belongs in the countdown hook. Reuse password criteria and token-expiry helpers; do not duplicate them for another flow.
- Put shared non-visual hooks in the owning package's `hooks` folder, not inside a UI component module. Reuse the React Pacer debounce hook from `@vaad/ui/hooks/use-debounced-search` across search inputs and feature packages; do not implement another debounce timer.
- Keep query/mutation keys in reusable objects. Use the existing toast provider for request errors and preserve rejected requests so callers can handle failures. Avoid duplicate error notifications.
- Use typed Next.js routes for navigation props. Keep Google authentication optional. Follow supplied designs and responsive behavior; artwork must fit its grid column without causing overflow and be hidden on smaller screens.
- Add concise JSDoc to important shared/core entry points when it explains their purpose. App adapters and ordinary UI do not need routine JSDoc.
- Confirm undocumented API contracts instead of inventing endpoints, payloads or successful behavior. Keep unresolved integrations separate from working UI. Never send real emails or change accounts merely to test a screen.
- Implement only the requested scope. Do not wire unrelated app flows, add unnecessary files or introduce tests that simply mirror trivial implementation details. Run `pnpm lint` and `pnpm typecheck`, fixing errors before delivery.

## Feature organization and API ownership

- Keep app-owned functionality in `apps/<app>/features/<feature>`. An overview/dashboard is a feature even when it summarizes several domains. Backend Swagger tags do not determine frontend ownership.
- Follow the organization established in `apps/admin/features/overview`: `components`, `columns`, `services`, `services/actions`, `hooks/queries`, `hooks/mutations`, `constants/queries.ts`, `types.ts`, and supporting `lib`/`utils` where needed. This is a reference, not mandatory scaffolding: create only the files and folders the feature actually uses. Add a store only for concrete client UI state that existing state mechanisms do not already cover.
- For one integration, use `services/api.ts` and `services/endpoint.ts`. For multiple integrations within a feature, use `services/api/<integration>.ts` and `services/endpoints/<integration>.ts` for each integration, such as board and discount. Export endpoint paths from those files for API functions or Server Actions.
- Keep endpoint paths in `services/`, outside `constants`. Keep React Query behavior in the owning hooks and reusable query/mutation keys in `constants/queries.ts`. Avoid scattering endpoint strings or putting feature requests in a general app-level API/hooks folder.
- Keep `packages/api-client` focused on HTTP transport, authentication callbacks and error normalization. Endpoint-specific requests belong to their feature; app authentication, environment configuration and audience-specific integration remain in the consuming app.
- Put shared backend contracts such as metric comparisons, pagination parameters and `PaginatedResponse<T>` in `packages/types` for consumption across apps and features. Keep this package type-only; runtime validation stays in the owning schemas. Reuse generated contracts where accurate. Keep feature-specific filters and responses with their owner, and do not redeclare contracts already exported by a shared package.
- Use React Query for server data and nuqs for URL state such as page, limit, search, tabs and filters. Do not mirror API results into a store. Independent dashboard sections should own their queries and loading/error/empty states so one failed section does not block the entire overview; avoid a large dashboard hook managing unrelated requests.

## Shared feature packages and composition

- Build the concrete app feature first, then extract the genuinely shared implementation when overlap between consumers is understood. Do not create empty packages for every menu item or prebuild a universal feature framework. Reuse existing packages immediately where they already fit.
- Put substantial shared features with their own domain contracts, provider integrations and UI in a focused workspace package, such as `packages/location`. Keep `packages/ui` for reusable UI primitives. Feature packages may consume `@vaad/ui`; do not make the UI package depend on a feature package.
- Shared features must work across admin, media partners and other consumers without app-specific dependencies. Keep app configuration, authentication and integration adapters in the consuming app, and keep route files thin.
- The same feature name does not imply the same backend contract or workflow. Share common forms, validation, table pieces and behavior; keep app-specific endpoints, permissions, routes and actions in thin app feature adapters. A few small adapters are preferable to coupling admin and partner workflows together.
- Prefer small components with clear responsibilities and composable children or focused component parts. Do not treat a large component with many options, mode flags or duplicated markup as composable merely because its provider is injectable. Extract only boundaries that make the current implementation easier to read and reuse; avoid speculative factories and provider frameworks.
- Reuse `@vaad/ui` DataTable primitives. A shared domain table is appropriate when row contracts, columns and behavior genuinely match; apps can supply action components or additional columns. Identical row data alone does not require identical presentation, and a trivial wrapper does not need extracting.
- Prefer a hook for reusable behavior and focused components receiving its state/actions for reusable UI, as with `useLogout`, `LogoutButton` and `LogoutProgress`. Reuse existing providers; do not add a provider or context solely to connect these pieces when props and composition suffice.
- Keep external provider details behind a small, typed boundary. Normalize results once so consumers do not depend on vendor response shapes. Keep lookup and map rendering independently replaceable, while preserving provider attribution and applicable data-use restrictions.

## React, server boundaries and configuration

- Apply the installed `vercel-react-best-practices` skill to relevant React/Next.js work and `vercel-composition-patterns` when designing or refactoring component APIs. Follow this repository's installed Next.js documentation when version-specific guidance differs.
- Avoid unnecessary `useEffect`, mirrored state, refs and memoization. Derive values during render and handle user-driven changes in event handlers. Use effects for actual external synchronization, such as map SDK setup and cleanup, rather than building a second data-fetching state machine.
- Reuse React Query for client-side server state when appropriate, including query keys, caching, loading, errors and retries. Reuse the existing debounce utilities instead of implementing another timer/request lifecycle. Add checks and abstractions only where they protect a concrete boundary or behavior.
- Server Actions can be imported into Client Components and called through React Query. Do not require a Route Handler solely because a request originates in a Client Component. Choose the transport for concrete requirements; authenticate and validate server entry points regardless of transport.
- Keep private provider API keys on the server. For location lookup, call the provider through a server-only implementation and return normalized location data to the client; never pass the private key as a client prop or expose it through a `NEXT_PUBLIC_` variable.
- Use the existing `@t3-oss/env-nextjs` environment schema for configuration validation. Do not duplicate missing-key checks, fallback configuration branches or manual environment errors throughout factories, hooks and UI. Keep credential validation separate from validation of user input and external API responses.
- Preserve mounted page/form state during temporary request or session failures where possible. Do not introduce navigation or unmount an edited form merely to show a loading/recovery state. Restoring a URL does not restore unsaved form values.

## Debugging and delivery

- Use `feat/` as the branch prefix for new work unless the user explicitly requests another prefix.

- Trace failures across the actual request and response boundaries before changing contracts. Distinguish backend errors from frontend schema/token parsing errors; passing mocked checks alone does not confirm live integration. If source and runtime behavior disagree, check the running dev server and compiled output before adding another workaround.
- Keep diagnostics minimal and sanitized: never log passwords, access/refresh tokens, raw auth responses or request configuration. Remove temporary debugging logs once the actual issue is confirmed resolved.
- When asked to create a PR, use `.github/pull_request_template.md`. Begin the Description section with "This PR", describe the final behavior, and report relevant validation and genuinely unresolved integrations.
