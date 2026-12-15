import { createHash } from "node:crypto"

import type { BackendSession } from "../types"

/**
 * Shares refresh work for the same token within this server process.
 * Successful results remain available for five seconds for overlapping requests;
 * coordination across server instances requires backend support or shared storage.
 */
export function createRefreshCoordinator() {
  const pending = new Map<string, Promise<BackendSession>>()
  return (refreshToken: string, refresh: () => Promise<BackendSession>) => {
    const key = createHash("sha256").update(refreshToken).digest("hex")
    const existing = pending.get(key)
    if (existing) return existing
    const promise = Promise.resolve().then(refresh)
    pending.set(key, promise)
    void promise.then(
      () => {
        setTimeout(() => pending.delete(key), 5_000).unref()
      },
      () => pending.delete(key)
    )
    return promise
  }
}
