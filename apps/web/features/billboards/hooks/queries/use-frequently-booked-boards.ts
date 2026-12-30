"use client"

import { useQuery } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"

import { billboardKeys } from "../../constants/queries"
import { fetchFrequentlyBookedBoards } from "../../services/actions/get-frequently-booked-boards"

export function useFrequentlyBookedBoards(limit = 3, enabled = true) {
  const { data: session, status } = useSession()
  const userId = status === "authenticated" ? session.user.id : "guest"

  return useQuery({
    queryKey: billboardKeys.frequentlyBooked(userId, limit),
    queryFn: () => fetchFrequentlyBookedBoards(limit),
    enabled: enabled && status !== "loading",
    staleTime: 30 * 60 * 1000,
  })
}
