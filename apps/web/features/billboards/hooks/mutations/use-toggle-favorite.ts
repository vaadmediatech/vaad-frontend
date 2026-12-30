"use client"

import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"
import type { LandingBoards, PublicBoard } from "@vaad/billboards"
import type { PaginatedResponse } from "@vaad/types"
import { usePathname, useRouter } from "next/navigation"

import { watchlistQueryKeys } from "@/features/dashboard/watchlist/constants/queries"
import { useWatchlistBoardState } from "@/features/dashboard/watchlist/hooks/queries/use-watchlist-board-state"
import { setWatchlistState } from "@/features/dashboard/watchlist/services/watchlist"

import { billboardKeys } from "../../constants/queries"

function updateFavorite(
  data: LandingBoards | undefined,
  id: string,
  favorite: boolean
) {
  if (!data) return data
  return {
    ...data,
    landingPageBillboards: Object.fromEntries(
      Object.entries(data.landingPageBillboards).map(([type, boards]) => [
        type,
        boards.map((board) =>
          board._id === id ? { ...board, favorite } : board
        ),
      ])
    ),
  }
}

function updateExploreFavorite(
  data: PaginatedResponse<PublicBoard> | undefined,
  id: string,
  favorite: boolean
) {
  if (!data) return data
  return {
    ...data,
    foundItems: data.foundItems.map((board) =>
      board._id === id ? { ...board, favorite } : board
    ),
  }
}

export function useToggleFavorite(id: string, favorite: boolean) {
  const { data: session, status } = useSession()
  const queryClient = useQueryClient()
  const router = useRouter()
  const pathname = usePathname()
  const userId = session?.user.id ?? "guest"
  const key = billboardKeys.landing(userId)
  const exploreKey = billboardKeys.exploreLists(userId)
  const favoriteKey = billboardKeys.favorite(userId, id)
  const watchlistKey = watchlistQueryKeys.list(userId)
  const boardStateKey = watchlistQueryKeys.board(userId, id)
  const boardState = useWatchlistBoardState(id)
  // Server-rendered cards also subscribe to the latest toggle for this board.
  const { data: saved } = useQuery<boolean>({
    queryKey: favoriteKey,
    queryFn: skipToken,
  })
  const selected = saved ?? boardState.data?.watching ?? favorite

  function setFavorite(value: boolean) {
    queryClient.setQueryData(favoriteKey, value)
    queryClient.setQueriesData<PaginatedResponse<PublicBoard>>(
      { queryKey: exploreKey },
      (data) => updateExploreFavorite(data, id, value)
    )
    queryClient.setQueryData<LandingBoards>(key, (data) =>
      updateFavorite(data, id, value)
    )
  }

  const mutationKey = billboardKeys.toggleFavorite(userId, id)
  const mutation = useMutation({
    mutationKey,
    mutationFn: () => setWatchlistState(id, !selected),
    onMutate: async () => {
      const cancelling = Promise.all([
        queryClient.cancelQueries({ queryKey: key }),
        queryClient.cancelQueries({ queryKey: exploreKey }),
        queryClient.cancelQueries({ queryKey: watchlistKey }),
        queryClient.cancelQueries({ queryKey: boardStateKey }),
      ])
      setFavorite(!selected)
      await cancelling
      return selected
    },
    onError: (_error, _variables, previous) =>
      setFavorite(previous ?? selected),
    onSuccess: async (watching) => {
      setFavorite(watching)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: watchlistKey }),
        queryClient.invalidateQueries({
          queryKey: watchlistQueryKeys.stats(userId),
        }),
        queryClient.invalidateQueries({ queryKey: boardStateKey }),
      ])
    },
  })

  function toggle() {
    if (status === "loading") return
    if (status !== "authenticated") {
      const next = pathname + window.location.search
      router.push(`/auth/login?${new URLSearchParams({ next })}`)
      return
    }
    if (!queryClient.isMutating({ mutationKey })) mutation.mutate()
  }

  return {
    toggle,
    favorite: selected,
    pending:
      mutation.isPending ||
      status === "loading" ||
      (status === "authenticated" && boardState.isPending),
  }
}
