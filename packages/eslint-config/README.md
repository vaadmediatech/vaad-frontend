# @vaad/eslint-config

Shared flat ESLint configurations for workspace consumers.

| Import                               | Use                                             |
| ------------------------------------ | ----------------------------------------------- |
| `@vaad/eslint-config/base`           | Base JS/TypeScript rules and import sorting     |
| `@vaad/eslint-config/next-js`        | Base rules plus Next.js and React Hooks rules   |
| `@vaad/eslint-config/react-internal` | Base rules plus React Hooks and browser globals |
| `@vaad/eslint-config/shadcn`         | Shared UI usage rules                           |

The base and React modules export `config`; the Next.js module exports `nextJsConfig`. The shadcn module exports `config` separately so consumers can choose where to apply it.

The shadcn rules check component restyling, raw colors, arbitrary values, inline styles and static classes. Layout exceptions are configured in `shadcn.js`. See an app's `eslint.config.js` for composition.

Run `pnpm lint` from the repository root or filter a workspace to check its configuration.
