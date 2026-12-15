## VAAD PROJECT DECISION / BRAINSTORMING DOCUMENT

This readme would serve as a doc to write my thouhgt regarding this project. from project decision, to architecure, and so on.

<!--  -->

- It's a must to use Figma MCP for this project. To fast-track UI implementdation.
- Use motion for sleek and neat interaction.
- Go through the relavant project from the back and see if thier is anything that might be helpful for this project and its setup. like packages, utils, and decision made over there.
- See if dedicated auth domain might work for this project to ease the need for having auth system in each app. (Optional)
- use semantic release for app versioning. starting from it being in beta just like it was done for scroll. move it to V1 the app has been launched.
- For a feature or tool that is needed by apps in this repo, it's a must to make them packages for DRY principle and to make life easier.
- Install relevant skill that would make implementation and code output solid.

## Releases

Use Node.js 26.13+ (`nvm use` selects the pinned version) and pnpm 11.25.0.

Work on feature branches, merge into `dev` for beta releases, then merge `dev`
into `main` when ready for a stable release. Do not push development changes to
`main` before launch: an eligible push there publishes a stable release.
With no existing tags, the first release from `dev` is `v1.0.0-beta.1`;
the first stable release from `main` is `v1.0.0`.

Use Conventional Commits in commits (or squash merge titles):

- `fix(web): ...` triggers a patch release.
- `feat(web): ...` triggers a minor release.
- `feat(web)!: ...` with a `BREAKING CHANGE: ...` footer triggers a major release.
- `docs(docs): ...`, `chore(repo): ...`, and `refactor(ui): ...` alone do not trigger releases.

GitHub Actions runs lint, typecheck, and build on PRs and pushes to `dev`/`main`.
Successful pushes publish repository-wide Git tags and GitHub release notes;
`dev` releases are marked as prereleases. This does not deploy the app, publish
npm packages, or commit version changes to package.json.

Before the first release, connect this checkout to its GitHub `origin`, push
both `main` and `dev`, and ensure repository policies allow the Actions
`GITHUB_TOKEN` to create tags and releases. No npm token is needed.
Run `pnpm release:dry-run` with GitHub authentication to preview a release.
For launch, merge rather than squash the complete `dev` history into `main`
so release ancestry stays intact. After launch, sync `main` back into `dev`.
Protect both branches with the `checks` job and use Conventional Commit squash
titles when merging individual feature PRs.

## Design system lint

Run `pnpm lint` for all workspaces, or `pnpm --filter web lint` /
`pnpm --filter @vaad/ui lint` individually. Shared policies live in
`packages/eslint-config/shadcn.js`:

- `no-restyle`: use component variants for appearance; callers control layout.
- `no-raw-colors`: use semantic theme colors.
- `no-arbitrary-values`: use tokens for appearance; custom layout values are allowed.
- `no-inline-styles`: use classes and CSS custom properties for dynamic values.
- `require-static-classes`: keep classes statically readable, avoiding interpolated utilities.

Shared UI component implementations are exempt from restyle, arbitrary-value,
and static-class restrictions; raw colors and inline styles remain checked.
`no-unknown-classes` is deferred until custom utility conventions are established.
All enabled rules are errors. The old warning-only plugin was removed so errors
actually block CI. TypeScript files use the TypeScript ESLint parser and unused-variable rule.
For a necessary exception, use a narrow ESLint disable with an explanation.

References: [semantic-release](https://github.com/semantic-release/semantic-release)
and [shadcn lint rules](https://github.com/shadcn-ui/lint#rules).

## Local Git hooks

`pnpm install` installs Husky hooks through the `prepare` script.
Before a commit, lint-staged runs ESLint with fixes on staged app/UI code and
Prettier on supported staged files. Each app/UI workspace has a lint-staged
config so ESLint runs from the correct workspace. Root and other package files
are formatted through the root config. Partially staged changes are handled by
lint-staged; only staged content is checked.

The `commit-msg` hook enforces Conventional Commits, for example
`feat(web): add dashboard` or `fix(ui): correct button state`.
A scope is required, using one or more of the allowed scopes:

| Scope               | Changes                                               |
| ------------------- | ----------------------------------------------------- |
| `web`               | Next.js web app                                       |
| `ui`                | Shared UI components, hooks, and styles               |
| `eslint-config`     | Shared ESLint configuration                           |
| `typescript-config` | Shared TypeScript configuration                       |
| `repo`              | Workspace tooling and changes spanning the repository |
| `deps`              | Dependency updates                                    |
| `ci`                | GitHub Actions and CI checks                          |
| `docs`              | Repository documentation                              |
| `release`           | Release configuration and tooling                     |

Examples: `refactor(ui): simplify button variants`,
`chore(deps): update dependencies`, and `ci(ci): update checks`.
Existing Conventional Commit types remain available, including `feat`, `fix`,
`refactor`, `perf`, `test`, `docs`, `build`, `ci`, `chore`, `style`, and `revert`.
Add new app/package scopes to `scope-enum` in `commitlint.config.mjs` when their
workspaces are introduced; `core` is not included because that package does not
exist yet. Standard merge and revert messages retain commitlint's default exemptions.

When squash merging feature PRs, use a Conventional Commit PR title too.
Full typecheck and build remain in CI to keep commits quick.

Run `pnpm lint:staged` manually to check staged files and
`pnpm commitlint --edit <message-file>` to validate a commit message.

## Consistent formatting and imports

Use the pinned Node/pnpm versions and `pnpm install --frozen-lockfile`.
The root `.prettierrc` defines the shared style: two spaces, double quotes,
no semicolons, LF line endings, and Tailwind class sorting. `.editorconfig`
provides editor defaults; `.gitattributes` normalizes text files to LF in Git.
VS Code settings and recommended extensions enable Prettier and ESLint on save.
Avoid also enabling editor "organize imports": ESLint owns import ordering.

- `pnpm format`: format all supported repository files.
- `pnpm format:check`: verify formatting without modifying files (also runs in CI).
- `pnpm lint:fix`: apply workspace ESLint fixes, including import/export ordering.

The shared ESLint config uses `simple-import-sort` for deterministic ordering
in the app/UI workspaces. Its default groups are side-effect imports (kept in
relative order), Node built-ins, packages, absolute imports, and relative imports.
Run `pnpm lint:fix` followed by `pnpm format` when normalizing existing code.
Husky applies both tools to staged app/UI files before commits; CI checks the
whole repository's formatting and all configured workspace lint targets.
Commit the pnpm lockfile so contributors and CI resolve the same tool versions.

Shared code direction: [Architecture](docs/architecture.md).

## Pull requests

GitHub uses `.github/pull_request_template.md` for new PR descriptions. Describe
the problem and resulting behavior, link related issues, report validation,
and include UI evidence or rollout details where relevant. Open feature PRs
against `dev` with a scoped Conventional Commit title. Promote `dev` into `main`
only when ready to publish a stable release.

## Workspace apps and shared dependencies

`pnpm dev` starts web, admin, and partners on ports 3000, 3001, and 3002.
Use `pnpm dev:web`, `pnpm dev:admin`, or `pnpm dev:partners` to run one app.
Shared external versions are managed through the default catalog in
`pnpm-workspace.yaml`; consumers use `catalog:`, internal packages use
`workspace:*`. Next, React, and React DOM retain their pinned versions.
See [Architecture](docs/architecture.md) for package ownership and asset folders.

New commit scopes: `admin`, `partners`, `assets`, `auth`, `api-client`,
`providers`, `constants`, `types`, and `lib`.
