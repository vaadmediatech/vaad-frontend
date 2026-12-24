"use client"

import { useQuery } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"

import { billboardKeys } from "../../constants/queries"
import { fetchLandingBoards } from "../../services/actions/get-landing-boards"

export function useLandingBoards() {
  const { data: session, status } = useSession()
  const userId = status === "authenticated" ? session.user.id : "guest"
  return useQuery({
    queryKey: billboardKeys.landing(userId),
    queryFn: fetchLandingBoards,
    enabled: status !== "loading",
    staleTime: 30 * 60 * 1000,
  })
}
