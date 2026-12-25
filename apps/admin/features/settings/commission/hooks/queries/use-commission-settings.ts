"use client"

import { useQuery } from "@tanstack/react-query"

import { commissionKeys } from "../../constants/queries"
import { getCommissionSettings } from "../../services/api"

export function useCommissionSettings(enabled = true) {
  return useQuery({
    queryKey: commissionKeys.settings(),
    queryFn: getCommissionSettings,
    enabled,
  })
}
