# API client

`createApiClient(config)` returns an isolated Axios instance. Each app supplies
its API base URL and request-specific headers; no endpoint or token persistence
is assumed. Create authenticated server clients per request. Add shared API error
handling against the real backend contract when it is available.
