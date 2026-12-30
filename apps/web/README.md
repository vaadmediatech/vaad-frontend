# VAAD Web

Public marketing site and customer app. It includes billboard discovery, cart and checkout, customer authentication, the customer dashboard, and a Sanity-backed blog and content studio.

## Run locally

From the repository root:

```bash
pnpm install --frozen-lockfile
cp apps/web/.env.example apps/web/.env.local
```

Set a unique `AUTH_SECRET` of at least 32 characters and the intended `NEXT_PUBLIC_API_URL`. See [env.ts](env.ts) for configuration validation.

```bash
pnpm dev:web
```

Open http://localhost:3000. Customer auth routes live under `app/auth`. The [proxy](proxy.ts) applies protection to the profile, settings and account path prefixes.

The dashboard route is composed from `features/dashboard/overview`. Its sections query customer metrics, outstanding payment, active campaigns, recent activity, and the watchlist independently. The upcoming campaign reminder uses the shared Notice component, stays fixed near the upper-right of the viewport, and stores per-user dismissal and snooze state in browser storage. “Remind Later” shows a toast and snoozes the reminder for 24 hours.

## Develop

Add public routes under `app` and app-specific workflows under `features`. Dashboard-owned areas are grouped under `features/dashboard` (overview, bookings, notifications, payments, profile, transactions, and watchlist), with each area kept as a separate feature. This code organization does not change the App Router route group or URLs. Shared auth forms come from [@vaad/auth](../../packages/auth/README.md); shared components come from [@vaad/ui](../../packages/ui/README.md).

Dashboard-owned areas are grouped under `features/dashboard` (overview, bookings, notifications, payments, profile, transactions, and watchlist). Keep each area as its own feature. The App Router dashboard route group remains in `app/(site)/(dashboard)`; this feature grouping does not change URLs.

Run `pnpm --filter web lint` and `pnpm --filter web typecheck` from the root.

## Sanity Studio

The CLI-generated blog schemas and Studio configuration live in `sanity/` and
`sanity.config.ts`. Studio is mounted at `/studio` in the `(studio)` route
group. Public pages and auth live in `(site)`.

Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in the
deployment environment as shown in `.env.example`. The VAAD project uses the
`production` dataset. The CLI added `http://localhost:3000` to its CORS origins.
Add the deployed web origin with credentials enabled in Sanity Manage before
using Studio there.

### Sanity TypeGen

Run `pnpm --filter web typegen` from the repository root to extract the Studio
schema to `sanity/schema.json` and generate TypeScript types in
`sanity/sanity-types.ts`. Both generated files should be committed. The web
app runs this command before development and production builds.

Define reusable GROQ queries with `defineQuery` from `next-sanity` and assign
each to a uniquely named variable. See `sanity/queries/post-queries.ts`.
Generated query result types are available as `PostsQueryResult` and
`PostBySlugQueryResult`, and the Sanity client can infer results for registered
queries.

For continuous regeneration, run `pnpm --filter web typegen:schema:watch` and
`pnpm --filter web typegen:watch` in separate terminals. Start the schema
watcher first so it can update the schema file when Studio definitions change.
