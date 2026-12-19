"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerKeys } from "../../constants/queries"
import { getPartnerOptions } from "../../services/api"

export function usePartnerOptions() {
  return useQuery({ queryKey: partnerKeys.options, queryFn: getPartnerOptions })
}
