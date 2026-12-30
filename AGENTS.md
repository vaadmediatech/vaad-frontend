# VAAD agent instructions

## Scope and repository conventions

- Read the nearest `AGENTS.md` for app-specific guidance. Follow the user's requested scope and preserve unrelated changes.
- Inspect the owning feature and shared packages before adding components, hooks, schemas, types or API helpers. Extend existing code when it fits.
- Keep changes focused. Create files and abstractions when they serve a current use case.
- Use `feat/` for new branches unless the user specifies another prefix.

## Code quality

- Give each file a clear responsibility. Use names that describe the actual flow, such as `loginSchema`.
- Infer types from schemas where possible. Reuse generated contracts and derive narrower types with `Pick` or `Omit`.
- Add concise JSDoc to shared entry points when it explains behavior or constraints.
- Apply the installed `vercel-react-best-practices` skill for React and Next.js work. Apply `vercel-composition-patterns` when designing or refactoring component APIs.

## Feature ownership

- Put app functionality in `apps/<app>/features/<feature>`. Dashboard overview is a feature even when it combines multiple domains.
- Keep route files thin. App configuration, permissions, routes and audience specific adapters belong to the app.
- Reuse shared code immediately when it fits. Extract new shared features after the overlap between consumers is clear. Shared packages must not import from apps.
- Keep domain features in focused packages when they own contracts, integrations and UI, as `packages/location` does. Keep UI primitives in `packages/ui`.
- Keep shared authentication forms, schemas, API functions and mutations in `packages/auth`. Keep app specific flows, such as admin team invitations, in the app's `features/auth`.

## Feature structure

Use `apps/admin/features/overview` as a reference. Create only the parts a feature needs.

- `components/` contains feature UI and `columns/` contains table column definitions.
- `schemas/` contains runtime validation. `types.ts` contains feature contracts that do not derive from schemas or shared types.
- `services/api.ts` and `services/endpoint.ts` serve a single integration. For multiple integrations, use `services/api/<name>.ts` and `services/endpoints/<name>.ts`. Keep Server Actions in `services/actions/` when needed.
- `hooks/queries/` and `hooks/mutations/` own React Query behavior. Keep reusable keys in `constants/queries.ts` and endpoint paths in `services/`.
- Use `lib/` or `utils/` for focused helpers. Add a store for client UI state that needs persistence or sharing beyond existing state mechanisms.

## UI and design

- Use [the design system guide](docs/design-tokens.md) for color, typography, spacing, radius and control sizes. Check the shared styles and Figma snapshot when updating tokens.
- Use shadcn components and semantic design tokens. Style buttons and links with button variants. Follow supplied designs and responsive behavior.
- Export component props from the component file. Keep domain contracts with their owner.
- Use React Hook Form, schema validation and shadcn Field components for forms.
- Reuse `PasswordInput`, `LoadingButton`, `Loading`, `Logo`, `Countdown` and navigation components. Keep countdown formatting in the countdown hook.
- Compose small components with focused props or children. Reuse DataTable primitives. Share domain columns and tables when their behavior and presentation match.
- Fit artwork within its grid column and hide it on smaller screens where the design requires it.
- Keep shared brand assets in `packages/assets`, auth artwork in `packages/auth` and app only assets in the app.

## Design review and implementation feedback

- Before implementing or changing a UI, inspect the supplied design and at least one existing screen/component that handles the same job. Follow the established structure and interactions instead of inventing a parallel pattern.
- Reuse the shared DataTable and its pagination, empty, loading, and error states when a feature needs a table. Use shared Select, form, dialog, confirmation, and button primitives instead of native controls or one-off equivalents.
- Match the design's spacing and borders at both levels: avoid padding already provided by the dashboard shell, avoid redundant nested containers, and preserve the inner header, row separators, and border alignment when removing an outer wrapper. Compare the resulting UI with the reference after structural changes.
- Keep detail pages consistent with existing detail pages, including the information layout and activity tables. Do not replace a designed table with a list or omit actions present in the reference without an explicit product decision.
- Reuse form content for create and edit flows when the fields and behavior overlap; keep operation-specific submit and mutation handling in their wrappers.
- Keep important actions understandable from their labels and placement. Do not remove existing actions such as Add role while changing the surrounding table or empty state. For permissions, retain a clear Permission/Access header and aligned row borders without redundant nested shells; read-only views should not show edit controls.
- Verify the rendered page after changes when it is available. If the source and live UI disagree, inspect the dev server and compiled output before concluding the fix is complete.

## State and React

- Use React Query for server data, nuqs for URL state and Zustand for client UI state when needed. Avoid copying query results into a store.
- Give independent dashboard sections their own queries and loading, error and empty states.
- Derive values during render and handle user actions in event handlers. Use effects for external synchronization and cleanup. Avoid unnecessary refs and memoization.
- Reuse `@vaad/ui/hooks/use-debounced-search` for search inputs. Put shared nonvisual hooks in the owning package's hooks directory.
- Preserve mounted forms during temporary request or session failures where possible. A restored URL cannot recover unsaved form values.

## APIs and server boundaries

- Keep `packages/api-client` focused on HTTP transport, authentication callbacks and error normalization. Feature requests belong to their feature.
- Confirm endpoint contracts before implementing requests. Keep unresolved integrations explicit. Authenticate and validate server entry points, including Server Actions.
- Choose Server Actions or Route Handlers according to the integration's needs. Client components can call Server Actions through React Query.
- Use the existing toast provider for request errors. Preserve rejected requests for callers and avoid duplicate notifications.
- Keep private provider keys on the server. Normalize vendor responses at the provider boundary. Preserve required attribution and data use restrictions.
- Put shared type contracts such as `PaginatedResponse<T>` in `packages/types`. Keep runtime schemas and feature specific contracts with their owners.
- Treat a domain enum/schema/constant as the source of truth across its feature. Reuse it for API input types, filters, forms, and UI options where those values have the same meaning; infer TypeScript types from schemas instead of repeating literal unions. Keep distinct domain concepts separate even when their labels or values look similar.
- Do not duplicate a contract between API helpers, feature types, runtime schemas, and components. Check for an existing schema or generated/shared contract first; keep only transformations or narrower derived types at the consuming boundary.

## Authentication and configuration

- Reuse password criteria and token expiry helpers. Keep Google authentication optional.
- Use typed Next.js routes for navigation props. Validate redirect destinations before navigation.
- Define app environment variables with `@t3-oss/env-nextjs` in the app's `env.ts`. Keep configuration validation there. Validate user input and external responses at their own boundaries.
- Keep client and server exports separate. Never expose private credentials through client props or `NEXT_PUBLIC_` variables.

## Debugging

- Trace the actual request and response through the caller, transport and schema. Distinguish backend errors from frontend parsing failures.
- When source and runtime disagree, inspect the running dev server and compiled output.
- Never log passwords, tokens, raw auth responses or request configuration. Remove temporary diagnostics after resolving the issue.
- Never send real emails or change accounts to test a screen without explicit authorization.

## Delivery

- Do not push implementation commits directly to `dev`. Work on a feature branch and open a PR; push directly to `dev` only when the user explicitly authorizes it. Open a PR for completed changes unless the user explicitly asks for a different delivery path.
- After changes, run `pnpm lint` and `pnpm typecheck`. Fix errors before delivery.
- Keep tests focused on meaningful behavior. Avoid tests that only mirror trivial implementation details.
- For PRs, use `.github/pull_request_template.md`. Begin the Description with “This PR”, describe the resulting behavior and report relevant validation and unresolved integrations.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
