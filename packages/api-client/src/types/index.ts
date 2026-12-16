import type { CreateAxiosDefaults, InternalAxiosRequestConfig } from "axios"

export type ApiErrorReporter = (error: unknown) => void

export type ApiClientConfig = CreateAxiosDefaults & {
  onError?: ApiErrorReporter
}

export type ApiAuthentication = {
  getAccessToken: () => Promise<string | null>
  refreshAccessToken: () => Promise<string | null>
}

export type AuthenticatedRequest = InternalAxiosRequestConfig & {
  authRetried?: boolean
  retryAfterRefresh?: boolean
  skipAuth?: boolean
}

declare module "axios" {
  interface AxiosRequestConfig {
    retryAfterRefresh?: boolean
    skipAuth?: boolean
  }
}
