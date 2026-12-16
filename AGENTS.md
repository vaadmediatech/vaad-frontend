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
- Keep query/mutation keys in reusable objects. Use the existing toast provider for request errors and preserve rejected requests so callers can handle failures. Avoid duplicate error notifications.
- Use typed Next.js routes for navigation props. Keep Google authentication optional. Follow supplied designs and responsive behavior; artwork must fit its grid column without causing overflow and be hidden on smaller screens.
- Add concise JSDoc to important shared/core entry points when it explains their purpose. App adapters and ordinary UI do not need routine JSDoc.
- Confirm undocumented API contracts instead of inventing endpoints, payloads or successful behavior. Keep unresolved integrations separate from working UI. Never send real emails or change accounts merely to test a screen.
- Implement only the requested scope. Do not wire unrelated app flows, add unnecessary files or introduce tests that simply mirror trivial implementation details. Run `pnpm lint` and `pnpm typecheck`, fixing errors before delivery.
