# @vaad/assets

Shared VAAD brand assets used across features. Auth-specific artwork lives in [@vaad/auth](../auth/README.md).

## Imports

```ts
import { brandIcons } from "@vaad/assets/icons"
import { images } from "@vaad/assets/images"
```

The icon index exports `logoDark`, `logoIcon` and `logoWhite`. The image index exports `emptyState`. These are static asset imports; consumers need bundler support for SVG files. Explicit asset subpaths are also exported.

When adding a shared asset, place it in `src/icons` or `src/images` and update the corresponding index. App-only assets can remain in the app. The [shared Logo component](../ui/README.md) selects the brand mark variant for UI use.
