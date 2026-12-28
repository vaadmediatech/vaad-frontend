"use client"

import { useQuery } from "@tanstack/react-query"

import { profileQueryKeys } from "../../constants/queries"
import { getCustomerProfile } from "../../services/api"

export function useCustomerProfile(userId: string) {
  return useQuery({
    queryKey: profileQueryKeys.detail(userId),
    queryFn: getCustomerProfile,
    enabled: Boolean(userId),
  })
}
