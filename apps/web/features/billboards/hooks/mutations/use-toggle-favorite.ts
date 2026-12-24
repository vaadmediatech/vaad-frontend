"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"
import type { LandingBoards, PublicBoard } from "@vaad/billboards"
import type { PaginatedResponse } from "@vaad/types"
import { usePathname, useRouter } from "next/navigation"

import { billboardKeys } from "../../constants/queries"
import { toggleBoardFavorite } from "../../services/actions/toggle-favorite"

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
  const key = billboardKeys.landing(session?.user.id ?? "guest")

  const exploreKey = billboardKeys.exploreLists(session?.user.id ?? "guest")

  function setExploreFavorite(value: boolean) {
    queryClient.setQueriesData<PaginatedResponse<PublicBoard>>(
      { queryKey: exploreKey },
      (data) => updateExploreFavorite(data, id, value)
    )
  }

  const mutation = useMutation({
    mutationKey: billboardKeys.toggleFavorite(id),
    mutationFn: () => toggleBoardFavorite(id),
    onMutate: async () => {
      await Promise.all([
        queryClient.cancelQueries({ queryKey: key }),
        queryClient.cancelQueries({ queryKey: exploreKey }),
      ])
      setExploreFavorite(!favorite)
      queryClient.setQueryData<LandingBoards>(key, (data) =>
        updateFavorite(data, id, !favorite)
      )
    },
    onError: () => {
      setExploreFavorite(favorite)
      queryClient.setQueryData<LandingBoards>(key, (data) =>
        updateFavorite(data, id, favorite)
      )
    },
    onSuccess: (saved) => {
      setExploreFavorite(saved)
      queryClient.setQueryData<LandingBoards>(key, (data) =>
        updateFavorite(data, id, saved)
      )
    },
  })

  function toggle() {
    if (status === "loading") return
    if (status !== "authenticated") {
      const next = pathname + window.location.search
      router.push(`/auth/login?${new URLSearchParams({ next })}`)
      return
    }
    mutation.mutate()
  }

  return { toggle, pending: mutation.isPending || status === "loading" }
}
