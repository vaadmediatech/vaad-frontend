"use client"

import { useQuery } from "@tanstack/react-query"

import { registrationQueryKeys } from "../../constants/queries"
import { getRegistration } from "../../services/api"
import { registrationDraftStore } from "../../store/registration-draft"

export function useRegistration(enabled = true) {
  return useQuery({
    enabled,
    queryKey: registrationQueryKeys.current,
    queryFn: async () => {
      const registration = await getRegistration()
      if (
        registration.verificationStatus === "PENDING" ||
        registration.verificationStatus === "APPROVED"
      )
        registrationDraftStore(registration.partnerId).persist.clearStorage()
      return registration
    },
  })
}
