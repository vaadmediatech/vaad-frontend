import axios, { type CreateAxiosDefaults } from "axios"

import { normalizeApiError } from "./errors/normalize-api-error"
import { attachAuthentication } from "./interceptors/authentication"
import type { ApiAuthentication } from "./types"

/**
 * Creates an isolated Axios client with shared defaults and optional authentication.
 * Create a new instance per server request when supplying user-specific credentials.
 */
export function createApiClient(
  config: CreateAxiosDefaults = {},
  authentication?: ApiAuthentication
) {
  const client = axios.create({ timeout: 15_000, ...config })
  if (authentication) {
    attachAuthentication(client, authentication)
  } else {
    client.interceptors.response.use(
      (response) => response,
      (error: unknown) => Promise.reject(normalizeApiError(error))
    )
  }
  return client
}
