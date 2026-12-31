"use client"

import { useQueryState } from "nuqs"

import { partnerRoutes } from "@/constants/navigation"

type Destination = (typeof partnerRoutes)[keyof typeof partnerRoutes]

export function usePartnerNavigation() {
  const [mode] = useQueryState("preview")
  const preview =
    process.env.NODE_ENV !== "development"
      ? undefined
      : mode === "submitted"
        ? "submitted"
        : mode === "dashboard" || mode === "registration"
          ? "dashboard"
          : undefined
  function link(path: Destination) {
    if (!preview) return path
    if (path === partnerRoutes.registration && preview === "submitted")
      return "/onboarding?preview=submitted" as const
    return `${path}?preview=${preview}` as const
  }
  return {
    preview,
    registrationHref: link(partnerRoutes.registration),
    link,
  } as const
}
