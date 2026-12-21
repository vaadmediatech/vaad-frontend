# @vaad/lib

Shared helpers for dates, formatting, downloads and clipboard access.

## Imports and behavior

```ts
import { daysUntilDate, formatCurrency, formatDate } from "@vaad/lib"
import { copyToClipboard } from "@vaad/lib/clipboard"
```

- `formatDate` displays dates in Lagos time using British English and returns a dash for invalid dates. `parseDate` reads a date-only value in local time and returns undefined when it cannot parse it.
- `daysUntilDate` counts calendar days until an ISO date, clamps past dates to zero and returns null for invalid or missing values.
- `formatCurrency` defaults to NGN and `formatNumber` uses Nigerian English. Both accept Intl number-format options.
- `downloadBlob` creates a browser download. `copyToClipboard` rejects when clipboard access is unavailable or the write fails.

Keep browser-only calls in client-side code. Add feature-specific helpers to their owning feature.
