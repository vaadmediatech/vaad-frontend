# @vaad/constants

Exports `APP_IDS`, the runtime list of app identifiers `web`, `admin` and `partners`.

```ts
import { APP_IDS } from "@vaad/constants"
import type { AppId } from "@vaad/types"
```

`AppId` is derived from the list in [@vaad/types](../types/README.md). Update the list when introducing an app identifier. Keep environment values and feature-specific constants with their owners.
