# API client

`createApiClient(config, authentication?)` creates an isolated Axios client.
It does not depend on Auth.js, React or app configuration.

- `create-api-client.ts`: instance defaults and interceptor registration.
- `interceptors/authentication.ts`: bearer headers and coordinated refresh/retry.
- `errors/`: a consistent `ApiError` with status and code, without raw Axios config.
- `types/`: authentication callbacks and request options.

Auth supplies `getAccessToken` and `refreshAccessToken` callbacks. Backend URLs
come from the consuming app. Authenticated clients reject requests to another
origin to avoid leaking credentials. Create server clients per request.

A 401 can trigger one refresh. GET/HEAD/OPTIONS requests retry once; mutations
are not replayed unless the caller explicitly sets `retryAfterRefresh: true`
for an operation known to be safe. `skipAuth: true` supports public requests.

React Query owns caching and request state; auth owns session persistence.
Shared endpoint functions can live here when needed; feature-specific endpoints
stay with their feature. No backend routes or forwarding endpoints are wired.

Backend `message` may be a string or a string array. `ApiError.message` is a
readable newline-separated message; `ApiError.messages` preserves the individual
nonempty strings. Invalid/empty payloads use a generic fallback. HTTP status and
Axios transport code are retained; cancellations bypass normalization/reporting.
No field names or business error codes are inferred from validation text.
