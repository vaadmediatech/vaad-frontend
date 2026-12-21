# VAAD design system

The shared UI package supplies the visual foundations for all three apps. Use its component variants and semantic Tailwind utilities when building screens.

The [Figma design system](https://www.figma.com/design/ECeTEECwrmFFagKJWP5ctf?node-id=194-1858) is the design reference. The [Figma token snapshot](../packages/ui/src/styles/figma-tokens.json) records source variables and text styles. The implementation lives in the following files.

| File                                                 | Responsibility                                      |
| ---------------------------------------------------- | --------------------------------------------------- |
| [tokens.css](../packages/ui/src/styles/tokens.css)   | Palette, typography, spacing and radius tokens      |
| [globals.css](../packages/ui/src/styles/globals.css) | Semantic colors, shadcn mappings and base styles    |
| [image.css](../packages/ui/src/styles/image.css)     | Image loading animation and reduced motion behavior |
| [UI components](../packages/ui/src/components)       | Component variants, sizes and interaction styles    |
| [fonts.ts](../packages/providers/src/fonts.ts)       | Shared Next.js font configuration                   |

## App setup

Import `@vaad/ui/globals.css` in the root layout. Apply the `poppins.variable` class from `@vaad/providers/fonts` and `font-sans` to the root HTML element. All three apps use this setup.

## Colors

Use semantic classes for component roles. The shared styles map them to palette values.

| Utility                                               | Current mapping       |
| ----------------------------------------------------- | --------------------- |
| `bg-background`, `bg-card`, `bg-popover`              | Surface 50            |
| `text-foreground`                                     | Grey 500              |
| `bg-primary`, `ring-ring`                             | Brand 500             |
| `text-primary-foreground`                             | Surface 50            |
| `bg-secondary`, `bg-accent`                           | Brand 50              |
| `text-secondary-foreground`, `text-accent-foreground` | Brand 700             |
| `bg-muted`, `text-muted-foreground`                   | Surface 500, Grey 300 |
| `border-border`, `border-input`                       | Grey 200              |
| `text-destructive`                                    | Error 600             |

Use palette utilities such as `text-success-500`, `bg-warning-50`, `text-info-500` and `text-purple-300` when the design calls for a specific status or accent. Figma's secondary blue and purple accent retain their own palettes. The shadcn secondary and accent roles use pale brand colors.

The palette follows resolved Figma variables and swatch fills. Some printed hex labels differ from the fills, including Primary 50 and Grey 200. Use the resolved values when updating tokens. The apps currently use the light theme; the source snapshot does not define a separate dark palette.

## Typography

Poppins is the shared font. Some Figma board headings say “GEIST” and some explanatory labels use Inter. The foundation text styles use Poppins. The shared font configuration loads weights 400, 500, 600 and 700.

| Utility                 | Size | Line height |
| ----------------------- | ---- | ----------- |
| `text-heading-1`        | 56px | 1.45        |
| `text-heading-2`        | 44px | 1.45        |
| `text-heading-2-strong` | 44px | 1.3         |
| `text-heading-3`        | 32px | 1.45        |
| `text-body-xl`          | 24px | 1.35        |
| `text-body-lg`          | 20px | 1.35        |
| `text-body-md`          | 18px | 1.35        |
| `text-action`           | 16px | 1.5         |
| `text-action-compact`   | 16px | 1.35        |
| `text-micro`            | 14px | 1.35        |
| `text-micro-sm`         | 12px | 1.35        |

Combine size utilities with the appropriate font weight. For example, use `text-heading-2-strong font-semibold` for the semibold H2 style. Use responsive classes such as `text-heading-3 md:text-heading-1` when the design changes size across breakpoints.

Figma style names can differ from their actual weights. The snapshot records the properties used to resolve those differences. Check the text style properties when choosing a weight.

## Spacing and radius

The Tailwind spacing unit is 4px. Examples include `gap-0.5` for 2px, `p-4` for 16px and `gap-11` for 44px. Use the spacing that fits the supplied design and responsive layout.

The primitive radius tokens in `tokens.css` range from 4px to 24px. The semantic radius mappings in `globals.css` use the shadcn base radius of 8px. For example, `rounded-lg` resolves to 8px and `rounded-xl` to 11.2px. Check both files when changing a radius.

## Form controls

Default buttons, inputs, select triggers, input groups and combobox inputs use 40px height. Combobox chip containers use a 40px minimum and can grow as chips wrap. Large buttons use 48px height.

Use button `size`, input `controlSize`, and select trigger or input group `size` to choose compact variants. The native input `size` attribute retains its HTML meaning. Textareas, checkboxes, radio buttons and switches retain their own dimensions.

## Updating the system

Update the shared tokens or component variant that owns the change. Check the affected components in their app layouts, including responsive sizes and focus states. Keep semantic mappings and this guide aligned with the implementation.
