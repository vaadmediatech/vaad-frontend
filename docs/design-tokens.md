# VAAD design tokens

Source: [Figma design system](https://www.figma.com/design/ECeTEECwrmFFagKJWP5ctf?node-id=194-1858).
Inspected with Figma MCP on 14 December 2026. Palette frames: `3165:4` and
`3175:69335`. Typography frames: `3161:27` and `3191:70459`.

## Where tokens live

- `packages/ui/src/styles/tokens.css`: shared Tailwind v4 palette, type sizes,
  spacing unit, and radius tokens.
- `packages/ui/src/styles/globals.css`: semantic aliases used by shadcn components.
- `packages/ui/src/styles/figma-tokens.json`: source variable and text-style
  snapshot, including actual font properties and original Figma names.
- `apps/web/app/layout.tsx`: self-hosted Poppins via `next/font/google`.

Import `@vaad/ui/globals.css` once in each app. New apps should load Poppins
with the `--font-poppins` CSS variable, then apply `font-sans` at the root.
Geist Mono remains a developer/code fallback, not a Figma typography choice.

## Typography

The actual foundation text styles use **Poppins**, despite the boards' “GEIST”
headings. Poppins 400, 500, 600, and 700 are loaded to cover their real properties.
Some explanatory palette-board labels use Inter; that is not the foundation
font. No browser requests to Google are needed: Next.js downloads fonts at build.

| Utility          | Size | Line height |
| ---------------- | ---- | ----------- |
| `text-heading-1` | 56px | 1.45        |
| `text-heading-2` | 44px | 1.45        |
| `text-heading-3` | 32px | 1.45        |
| `text-body-xl`   | 24px | 1.35        |
| `text-body-lg`   | 20px | 1.35        |
| `text-body-md`   | 18px | 1.35        |
| `text-action`    | 16px | 1.5         |
| `text-micro`     | 14px | 1.35        |
| `text-micro-sm`  | 12px | 1.35        |

Combine sizes with `font-normal`, `font-medium`, `font-semibold`, or `font-bold`.
Use responsive utilities when implementing screens, e.g.
`text-heading-3 md:text-heading-1`. These tokens do not change every heading's
size globally.

Figma exceptions: the H2 semibold style uses 1.3 line height, so use
`text-heading-2-strong font-semibold`. Medium/semibold action styles
use 1.35, exposed as `text-action-compact`. Some style names
mislabel their actual weights: “Heading 1 - Medium” and “Heading 2 - Medium”
are Regular, while “Heading 1 - Semibold” is Bold. The snapshot preserves these
facts; choose weight from the real design node rather than its label.

## Palette and semantic mapping

All variable-bound colors use their resolved values. White/surface shades come
from the palette swatches. Palette-board printed hex labels are occasionally
inconsistent with the fills (including Primary 50 and Grey 200); the fills and
bound variables take precedence.

| Family         | Base    | Tailwind utilities                  |
| -------------- | ------- | ----------------------------------- |
| Primary blue   | #0177AB | `bg-brand-500`, `text-brand-700`    |
| Grey           | #141212 | `text-grey-500`, `border-grey-200`  |
| White/surface  | #FFFFFF | `bg-surface-50`, `bg-surface-500`   |
| Error          | #FF2C2C | `text-error-600`, `bg-error-50`     |
| Warning        | #F59E0B | `text-warning-500`, `bg-warning-50` |
| Success        | #10B981 | `text-success-500`, `bg-success-50` |
| Secondary blue | #0EA5E9 | `text-info-500`, `bg-info-50`       |
| Purple accent  | #8B5CF6 | `text-purple-300`, `bg-purple-50`   |
| Orange         | #FF8D28 | `text-orange-300`, `bg-orange-50`   |

Use semantic utilities (`bg-primary`, `text-foreground`, `bg-muted`,
`border-border`) for ordinary components. The shadcn aliases are implementation
mappings: `primary` uses brand 500, `foreground` grey 500, muted text grey 300,
and borders grey 200. `secondary` and `accent` use a pale brand surface for
shadcn's secondary buttons and highlighted menu items. Figma's secondary blue
and purple accent retain their separate `info-*` and `purple-*` palettes.

The file defines only one color mode. Dark-mode semantic aliases are provisional
implementation fallbacks using the same primitives, not approved Figma values.
Status foreground aliases use the darker end of each status palette.

## Spacing and radii

Figma spacing values: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 44, 56, 64, 72,
80, and 120px. The 4px Tailwind spacing unit represents them without new magic
numbers: `gap-0.5` = 2px, `p-4` = 16px, `gap-11` = 44px, and `p-30` = 120px.
Other Tailwind scale values remain available; the design is not restricted to
these spacing values by lint.

Radii: `rounded-none` = 0, `rounded-xs` = 4px, `rounded-sm` = 8px,
`rounded-md` = 12px, `rounded-lg` = 16px, `rounded-xl` = 20px,
`rounded-2xl` = 24px, and `rounded-full` = 999px. The shadcn `--radius`
base is 8px. Screen/component implementation should select the appropriate
radius rather than assuming every component has the same one.

## Form control height

Default buttons, inputs, select triggers, input groups, and combobox inputs use
40px (`h-10`). Combobox chip containers use a 40px minimum and grow for wrapping.
Large buttons use 48px (`size="lg"`). Textareas remain multiline; checkbox,
radio, switch, menu items, and compact popup search fields retain their own sizes.

Use `size="sm"` / `size="xs"` for compact buttons, `controlSize="sm"` for inputs,
and `size="sm"` for select triggers or input groups. Native input `size` keeps its
HTML meaning. Grouped inputs fill their parent; action buttons keep compact sizes.
Default and `icon-lg` icon buttons are 40px square. Typography, padding, and radius
are configured separately from control height.
