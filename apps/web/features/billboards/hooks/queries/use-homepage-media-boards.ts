"use client"

import { useQueries } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"

import { billboardKeys } from "../../constants/queries"
import type { HomepageMediaType } from "../../schemas/homepage-media"
import { fetchHomepageMediaBoards } from "../../services/actions/get-homepage-media-boards"

export function useHomepageMediaBoards(
  mediaTypes: readonly HomepageMediaType[]
) {
  const { data: session, status } = useSession()
  const userId = status === "authenticated" ? session.user.id : "guest"
  const queries = useQueries({
    queries: mediaTypes.map((mediaType) => ({
      queryKey: billboardKeys.explore(userId, mediaType),
      queryFn: () => fetchHomepageMediaBoards(mediaType),
      enabled: status !== "loading",
      staleTime: 30 * 60 * 1000,
    })),
  })

  return mediaTypes.map((mediaType, index) => ({
    mediaType,
    query: queries[index]!,
    waitingForSession: status === "loading",
  }))
}
