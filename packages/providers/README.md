# @vaad/providers

Shared React provider composition and font configuration for the Next.js apps.

## App providers

```tsx
import { AppProviders } from "@vaad/providers"

;<AppProviders>{children}</AppProviders>
```

The client component composes React Query, ToastProvider, the nuqs App Router adapter, TooltipProvider and TopLoader. Query Devtools load in development. Mount app-specific session providers in the app.

## Query clients

`getQueryClient` returns a fresh client on the server and a stable instance in the browser. Queries are fresh for 60 seconds by default, with retries and window-focus refetching disabled. Mutations also default to no retries. Use `createQueryClient` when a separate client is needed and retain one request-local instance for server prefetching.

Clear private cached data when ending or switching sessions. Import `poppins` from `@vaad/providers/fonts` for the shared Next font configuration.
