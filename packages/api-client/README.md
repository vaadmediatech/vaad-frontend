# @vaad/api-client

Creates Axios clients with normalized errors and optional bearer authentication. App configuration and session storage belong to the consumer.

## Create a client

```ts
import { createApiClient } from "@vaad/api-client"

const client = createApiClient(
  { baseURL: apiURL },
  {
    getAccessToken,
    refreshAccessToken,
  }
)
```

Supply the URL and token callbacks from the app. Without the second argument, the client still normalizes response errors. Use a new client per server request when credentials are user-specific.

Authenticated clients restrict requests to the configured origin. A 401 can trigger a coordinated refresh. GET, HEAD and OPTIONS requests retry once after a successful refresh. Other methods require `retryAfterRefresh: true` to replay. Set `skipAuth: true` for public requests.

## Errors and uploads

`ApiError` exposes a readable message, individual messages, status and code where available. Cancellation bypasses normalization and reporting. Pass `onError` in the client config to connect an app error reporter.

`createFileUploader(client)` returns an upload function accepting a file, abort signal and progress callback. It posts multipart data to `/files/uploads/many` and returns the first file URL. A missing URL rejects the upload.

See [auth](../auth/README.md) for session integration and [hooks](../hooks/README.md) for upload state.
