# @vaad/ui

Shared UI primitives, dashboard components, hooks and Tailwind design tokens for VAAD apps.

## Use components

```tsx
import { Button } from "@vaad/ui/components/button"
import { Logo } from "@vaad/ui/components/logo"

;<Button variant="outline">View details</Button>
```

Import components through their exported subpaths. Use component variants for appearance and semantic tokens for colors. Keep feature-specific composition in the app or owning feature package.

`@vaad/ui/components/notice` exports a composable notice card. Use `Notice`, `NoticeHeader`, `NoticeTitle`, `NoticeDescription`, `NoticeContent`, and `NoticeActions` to assemble notices; `NoticeClose` and `NoticeToggle` add optional dismiss and collapse controls. The card supports default and compact sizing, and actions can be horizontal or stacked. Use shared `Button` variants for actions rather than recreating button styles. `muted` provides a filled low-emphasis button surface.

## Styles and behavior

Import `@vaad/ui/globals.css` in the app's root layout and use `@vaad/ui/postcss.config` for the shared PostCSS configuration. The stylesheet includes Tailwind sources for shared components, auth and location. See [Design tokens](../../docs/design-tokens.md) for token mappings.

- `@vaad/ui/components/data-table` provides table rendering and `useDataTable` for pagination, search and filters. Query mode uses nuqs; server consumers provide the total and fetch data using the returned state.
- `@vaad/ui/hooks/use-debounced-search` uses React Pacer for search input debouncing.
- `@vaad/ui/hooks/use-countdown` exposes remaining seconds, a formatted label and restart.
- `@vaad/ui/components/notify` exports the toast API and provider. The [shared app providers](../providers/README.md) mount the provider.

Run `pnpm --filter @vaad/ui lint` and `pnpm --filter @vaad/ui typecheck` to check this package.
