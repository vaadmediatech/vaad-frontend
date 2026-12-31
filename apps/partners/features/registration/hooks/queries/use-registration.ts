"use client"

import { useQuery } from "@tanstack/react-query"

import { registrationQueryKeys } from "../../constants/queries"
import { getRegistration } from "../../services/api"

export function useRegistration() {
  return useQuery({
    queryKey: registrationQueryKeys.current,
    queryFn: getRegistration,
  })
}
