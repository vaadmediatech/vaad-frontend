import type { QueryClient } from "@tanstack/react-query"

/** Stops private requests and checks Auth.js actually returned the expected logout destination. */
export async function logoutSession(
  queryClient: QueryClient,
  endSession: () => Promise<unknown>,
  expectedRedirect: string
) {
  await queryClient.cancelQueries()
  queryClient.clear()
  const result = await endSession()
  if (
    typeof result !== "object" ||
    result === null ||
    !("url" in result) ||
    result.url !== expectedRedirect
  ) {
    throw new Error("Logout could not be confirmed. Please try again.")
  }
}
