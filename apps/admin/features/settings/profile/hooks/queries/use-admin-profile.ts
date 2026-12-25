"use client"

import { useQuery } from "@tanstack/react-query"

import { profileKeys } from "../../constants/queries"
import { getAdminProfile } from "../../services/api"

export function useAdminProfile(enabled = true) {
  return useQuery({
    queryKey: profileKeys.detail(),
    queryFn: getAdminProfile,
    enabled,
  })
}
