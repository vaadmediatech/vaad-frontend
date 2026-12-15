# Shared authentication

Structure only: client/server entrypoints, configuration, components, flows,
schemas, and auth-specific `assets/images` and `assets/icons`. Session methods,
backend routes, forms, redirects, and permissions are deliberately pending the
backend contract. `@vaad/auth/server` is guarded with `server-only`.

Apps own their route/action adapters. Pass an `AuthAppConfig` with an app ID,
login path, validated post-login path, and signup policy. Never trust an arbitrary
user-supplied redirect. Shared forms will use React Hook Form, Zod, and its resolver.
