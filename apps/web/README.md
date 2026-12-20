# VAAD Web

Public website and customer authentication app. The home page currently contains a shared UI starter screen.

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

## Develop

Add public routes under `app` and app-specific workflows under `features`. Shared auth forms come from [@vaad/auth](../../packages/auth/README.md); shared components come from [@vaad/ui](../../packages/ui/README.md).

Run `pnpm --filter web lint` and `pnpm --filter web typecheck` from the root.
