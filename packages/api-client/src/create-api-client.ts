import axios from "axios"

import { rejectApiError } from "./errors/normalize-api-error"
import { attachAuthentication } from "./interceptors/authentication"
import type { ApiAuthentication, ApiClientConfig } from "./types"

/**
 * Creates an isolated Axios client with shared defaults and optional authentication.
 * Create a new instance per server request when supplying user-specific credentials.
 */
export function createApiClient(
  config: ApiClientConfig = {},
  authentication?: ApiAuthentication
) {
  const { onError, ...axiosConfig } = config
  const client = axios.create({ timeout: 15_000, ...axiosConfig })
  if (authentication) {
    attachAuthentication(client, authentication, onError)
  } else {
    client.interceptors.response.use(
      (response) => response,
      (error: unknown) => rejectApiError(error, onError)
    )
  }
  return client
}
