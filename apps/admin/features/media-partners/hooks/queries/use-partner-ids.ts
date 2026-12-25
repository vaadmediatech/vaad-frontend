"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerIdKeys } from "../../constants/partner-id-queries"
import { partnerKeys } from "../../constants/queries"
import { getPartnerOptions } from "../../services/api"
import {
  getPartnerIdOptions,
  getPartnerIds,
} from "../../services/api/partner-ids"
import type { PartnerIdOptionsParams, PartnerIdParams } from "../../types"

export function usePartnerIds(params: PartnerIdParams) {
  return useQuery({
    queryKey: partnerIdKeys.list(params),
    queryFn: () => getPartnerIds(params),
  })
}

export function usePartnerIdOptions(
  params: PartnerIdOptionsParams,
  enabled = true
) {
  return useQuery({
    queryKey: partnerIdKeys.options(params),
    queryFn: () => getPartnerIdOptions(params),
    enabled,
  })
}

export function usePartnerAssignmentOptions(enabled = true) {
  return useQuery({
    queryKey: partnerKeys.options,
    queryFn: getPartnerOptions,
    enabled,
  })
}
