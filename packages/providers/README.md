# App providers

`AppProviders` composes TanStack Query, the Next App Router nuqs adapter,
the shared TooltipProvider, and TopLoader. Use it once around app content.
All apps are light-only; next-themes and the theme shortcut have been removed.
TanStack Devtools hosts the Query panel in development only, loaded lazily.
No Vite plugin is needed for these Next.js apps. No auth provider is invented.

`getQueryClient()` returns a fresh server instance and a stable browser instance.
Clear private cached data on logout/account changes once authentication is wired.
For server prefetching, retain one request-local client for prefetch/dehydration.
`@vaad/providers/fonts` centralizes the shared Poppins Next font definition.
React/React DOM/Next are peer dependencies and use the same catalog as the apps.

`NODE_ENV` is a declared Turbo input and Node types are explicit in this package
so the development-only `process.env.NODE_ENV` check is typed and linted.
