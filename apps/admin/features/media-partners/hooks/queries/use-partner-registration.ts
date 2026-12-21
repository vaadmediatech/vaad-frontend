"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerKeys } from "../../constants/queries"
import {
  getPartnerBoards,
  getPartnerReasons,
  getPartnerRegistration,
} from "../../services/api"

export function usePartnerRegistration(id: string) {
  return useQuery({
    queryKey: partnerKeys.registration(id),
    queryFn: () => getPartnerRegistration(id),
    enabled: !!id,
  })
}

export function usePartnerBoards(id: string, page: number, limit: number) {
  return useQuery({
    queryKey: partnerKeys.boards(id, page, limit),
    queryFn: () => getPartnerBoards(id, page, limit),
    enabled: !!id,
  })
}

export function usePartnerReasons(enabled: boolean) {
  return useQuery({
    queryKey: partnerKeys.reasons,
    queryFn: getPartnerReasons,
    enabled,
  })
}
