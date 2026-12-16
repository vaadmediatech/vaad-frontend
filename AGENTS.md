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

## Shared feature packages and composition

- Put substantial shared features with their own domain contracts, provider integrations and UI in a focused workspace package, such as `packages/location`. Keep `packages/ui` for reusable UI primitives. Feature packages may consume `@vaad/ui`; do not make the UI package depend on a feature package.
- Shared features must work across admin, media partners and other consumers without app-specific dependencies. Keep app configuration, authentication and integration adapters in the consuming app, and keep route files thin.
- Prefer small components with clear responsibilities and composable children or focused component parts. Do not treat a large component with many options, mode flags or duplicated markup as composable merely because its provider is injectable. Extract only boundaries that make the current implementation easier to read and reuse; avoid speculative factories and provider frameworks.
- Keep external provider details behind a small, typed boundary. Normalize results once so consumers do not depend on vendor response shapes. Keep lookup and map rendering independently replaceable, while preserving provider attribution and applicable data-use restrictions.

## React, server boundaries and configuration

- Apply the installed `vercel-react-best-practices` skill to relevant React/Next.js work and `vercel-composition-patterns` when designing or refactoring component APIs. Follow this repository's installed Next.js documentation when version-specific guidance differs.
- Avoid unnecessary `useEffect`, mirrored state, refs and memoization. Derive values during render and handle user-driven changes in event handlers. Use effects for actual external synchronization, such as map SDK setup and cleanup, rather than building a second data-fetching state machine.
- Reuse React Query for client-side server state when appropriate, including query keys, caching, loading, errors and retries. Reuse the existing debounce utilities instead of implementing another timer/request lifecycle. Add checks and abstractions only where they protect a concrete boundary or behavior.
- Server Actions can be imported into Client Components and called through React Query. Do not require a Route Handler solely because a request originates in a Client Component. Choose the transport for concrete requirements; authenticate and validate server entry points regardless of transport.
- Keep private provider API keys on the server. For location lookup, call the provider through a server-only implementation and return normalized location data to the client; never pass the private key as a client prop or expose it through a `NEXT_PUBLIC_` variable.
- Use the existing `@t3-oss/env-nextjs` environment schema for configuration validation. Do not duplicate missing-key checks, fallback configuration branches or manual environment errors throughout factories, hooks and UI. Keep credential validation separate from validation of user input and external API responses.
