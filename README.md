# VAAD Frontend

VAAD is a Next.js monorepo for the public website, internal admin workspace, and media partner workspace. Apps own their routes and workflows. Shared packages provide authentication, UI, location lookup, and supporting tools.

## Get started

Use Node.js 26.15.0 (see [.nvmrc](.nvmrc)) and pnpm 11.25.0 (see [package.json](package.json)).

```bash
nvm use
pnpm install --frozen-lockfile
cp apps/web/.env.example apps/web/.env.local
cp apps/admin/.env.example apps/admin/.env.local
cp apps/partners/.env.example apps/partners/.env.local
```

Configure the environment files for the apps you intend to run. Set a unique `AUTH_SECRET` of at least 32 characters per app and set `NEXT_PUBLIC_API_URL` to the intended backend URL. Admin also requires a server-side `GEOAPIFY_API_KEY` for location services. The examples contain sample backend URLs; check them before connecting to a shared environment. Each app validates its configuration in its `env.ts`.

```bash
pnpm dev:web       # http://localhost:3000
pnpm dev:admin     # http://localhost:3001
pnpm dev:partners  # http://localhost:3002
```

Run one command per terminal, or use `pnpm dev` to start all three apps.

## Workspace

| App                       | Responsibility                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| [web](apps/web)           | Public marketing site, customer authentication, discovery, checkout, dashboard, and content |
| [admin](apps/admin)       | Internal dashboard, board and discount management, and other admin routes                   |
| [partners](apps/partners) | Media partner authentication and workspace entry point                                      |

The admin app also contains routes whose feature implementation may still be in progress. The presence of a route alone does not establish backend support.

| Package                                                                                                                | Responsibility                                                                   |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [ui](packages/ui)                                                                                                      | Shared UI components, hooks, and design tokens                                   |
| [auth](packages/auth)                                                                                                  | Shared authentication flows, session handling, and client/server helpers         |
| [api-client](packages/api-client)                                                                                      | Axios transport, authentication callbacks, and error normalization               |
| [location](packages/location)                                                                                          | Address search, map components, and provider boundaries                          |
| [providers](packages/providers)                                                                                        | Shared React providers and query client setup                                    |
| [hooks](packages/hooks), [lib](packages/lib)                                                                           | Reusable hooks and utilities                                                     |
| [billboards](packages/billboards), [types](packages/types), [constants](packages/constants), [assets](packages/assets) | Shared billboard contracts, cross-app types, runtime constants, and brand assets |
| [seo](packages/seo)                                                                                                    | Shared Next.js metadata helpers                                                  |
| [monitoring](packages/monitoring)                                                                                      | Client and server monitoring entry points                                        |
| [eslint-config](packages/eslint-config), [typescript-config](packages/typescript-config)                               | Shared tooling configuration                                                     |

Apps configure their own authentication and API endpoints. Feature-specific requests and React Query hooks live with the owning feature, such as [admin boards](apps/admin/features/boards). See [Architecture](docs/architecture.md) for shared-code conventions and [the backend API reference](docs/api.md) when checking endpoint contracts. Confirm the relevant frontend implementation and backend contract before integrating.

## Development checks

| Command             | Purpose                             |
| ------------------- | ----------------------------------- |
| `pnpm lint`         | Run configured workspace lint tasks |
| `pnpm typecheck`    | Run workspace TypeScript checks     |
| `pnpm format:check` | Check repository formatting         |
| `pnpm format`       | Format supported repository files   |
| `pnpm lint:fix`     | Apply workspace ESLint fixes        |
| `pnpm build`        | Build the workspace apps            |

The build loads app environment schemas. Configure the required variables before building. CI runs formatting, lint, typecheck, and build checks on pull requests and pushes to `dev` and `main`.

Husky runs lint-staged before commits and commitlint on commit messages. Use a scoped Conventional Commit such as `feat(admin): add board filters` or `docs(docs): update setup guide`. The allowed scopes are in [commitlint.config.mjs](commitlint.config.mjs). Shared external dependency versions live in the [pnpm catalog](pnpm-workspace.yaml); internal dependencies use `workspace:*`.

## Pull requests and releases

Open feature PRs against `dev` and use a Conventional Commit title. The [PR template](.github/pull_request_template.md) provides the description structure.

The [release configuration](release.config.mjs) uses semantic-release. Eligible pushes to `dev` publish beta Git tags and GitHub releases. Eligible pushes to `main` publish stable releases after checks pass. A `fix` triggers a patch, a `feat` a minor release, and a breaking change a major release under the default commit analyzer rules.

Merge the full `dev` history into `main` for launch, then sync `main` back into `dev` to preserve release ancestry. A push to `main` can publish a stable release. The workflow does not deploy apps or publish npm packages.

To preview release analysis with GitHub authentication, run `pnpm release:dry-run`.

## Further reading

- [Authentication and integration boundaries](packages/auth/README.md)
- [Location setup and usage](packages/location/README.md)
- [API client behavior](packages/api-client/README.md)
- [Design tokens](docs/design-tokens.md)
