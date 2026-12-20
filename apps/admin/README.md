# VAAD Admin

Internal operations app for dashboard and board management. Other routes include bookings, customers, media partners and transactions. Check each feature's implementation for its current integration state.

## Run locally

From the repository root, install dependencies and copy the example environment file:

```bash
pnpm install --frozen-lockfile
cp apps/admin/.env.example apps/admin/.env.local
```

Set `AUTH_SECRET` to a unique value of at least 32 characters, `NEXT_PUBLIC_API_URL` to the intended backend and `GEOAPIFY_API_KEY` to a server-side Geoapify key. See [env.ts](env.ts) for validation.

```bash
pnpm dev:admin
```

Open http://localhost:3001. Admin authentication protects non-auth routes through [proxy.ts](proxy.ts).

## Work on a feature

Routes live in `app`. Feature components, queries, schemas and endpoint adapters live in `features`. Start with [overview](features/overview) for dashboard sections and [boards](features/boards) for board management. The [location adapter](features/location) keeps the Geoapify key on the server.

Run `pnpm --filter admin lint` and `pnpm --filter admin typecheck` from the root. See the [workspace README](../../README.md) for full checks and release guidance.
