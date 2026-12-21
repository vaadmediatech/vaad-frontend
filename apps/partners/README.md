# VAAD Media Partners

Media partner app with signup, login and account recovery. The protected home page is a workspace entry point awaiting further feature implementation.

## Run locally

From the repository root:

```bash
pnpm install --frozen-lockfile
cp apps/partners/.env.example apps/partners/.env.local
```

Set a unique `AUTH_SECRET` of at least 32 characters and the intended `NEXT_PUBLIC_API_URL`. See [env.ts](env.ts) for configuration validation.

```bash
pnpm dev:partners
```

Open http://localhost:3002. The [proxy](proxy.ts) protects routes outside the auth area.

## Develop

Routes live in `app`; app-specific workflows belong in `features`. The app configures the media-partner audience in [auth.ts](auth.ts) and uses [shared authentication](../../packages/auth/README.md).

Run `pnpm --filter partners lint` and `pnpm --filter partners typecheck` from the root.
