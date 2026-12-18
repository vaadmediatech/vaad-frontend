import { isServer, QueryClient } from "@tanstack/react-query"

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: false,
        refetchOnWindowFocus: false,
      },
      mutations: { retry: false },
    },
  })
}

let browserQueryClient: QueryClient | undefined

export function getQueryClient() {
  // Each server render gets its own cache; the browser keeps a stable instance.
  if (isServer) return createQueryClient()
  return (browserQueryClient ??= createQueryClient())
}
