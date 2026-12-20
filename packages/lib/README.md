# @vaad/lib

Shared helpers for date calculations, number formatting and clipboard access.

## Imports and behavior

```ts
import { daysUntilDate, formatCurrency } from "@vaad/lib"
import { copyToClipboard } from "@vaad/lib/clipboard"
```

- `daysUntilDate` counts calendar days until an ISO date, clamps past dates to zero and returns null for invalid or missing values.
- `formatCurrency` defaults to NGN and `formatNumber` uses Nigerian English. Both accept Intl number-format options.
- `copyToClipboard` rejects when clipboard access is unavailable or the write fails.

Keep browser-only calls in client-side code. Add feature-specific helpers to their owning feature.
