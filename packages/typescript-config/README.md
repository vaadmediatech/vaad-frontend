# @vaad/typescript-config

Shared TypeScript configurations. Extend the appropriate JSON file from a workspace `tsconfig.json`.

| File                 | Settings                                                                        |
| -------------------- | ------------------------------------------------------------------------------- |
| `base.json`          | Strict checking, ES2022, NodeNext resolution and unchecked indexed access       |
| `nextjs.json`        | Extends base with Next.js plugin, bundler resolution, preserved JSX and no emit |
| `react-library.json` | Extends base with bundler resolution and React JSX                              |

```json
{
  "extends": "@vaad/typescript-config/nextjs.json"
}
```

Add workspace-specific includes, excludes and aliases in the consuming config. Run `pnpm typecheck` from the root to check configured workspace tasks.
