import axios from "axios"

import type { ApiErrorReporter } from "../types"
import { ApiError } from "./api-error"

/** Converts Axios failures to ApiError without exposing request config; preserves cancellations. */
export function normalizeApiError(error: unknown): unknown {
  if (!axios.isAxiosError(error) || axios.isCancel(error)) return error
  const body: unknown = error.response?.data
  const message =
    typeof body === "object" && body !== null && "message" in body
      ? body.message
      : undefined
  return new ApiError(
    typeof message === "string"
      ? message
      : "The request could not be completed.",
    error.response?.status,
    error.code
  )
}

export function rejectApiError(
  error: unknown,
  report?: ApiErrorReporter
): never {
  const normalized = normalizeApiError(error)
  if (!axios.isCancel(error)) report?.(normalized)
  throw normalized
}
