"use client"

import {
  type NotificationData,
  NotificationProvider,
} from "@vaad/ui/components/notification"
import { type ReactNode, useState } from "react"

import { useRegistration } from "@/features/registration/hooks/queries/use-registration"
import type { PartnerVerificationStatus } from "@/features/registration/types"

import { usePartnerNavigation } from "../hooks/use-partner-navigation"

const messages = {
  NOT_SUBMITTED:
    "Complete your business registration to submit it for verification.",
  PENDING: "Your registration is under review.",
  APPROVED: "Your business registration has been verified.",
  REJECTED: "Review the requested changes to your registration.",
} satisfies Record<PartnerVerificationStatus, string>

export type PartnerNotificationsProps = { children: ReactNode }

export function PartnerNotifications({ children }: PartnerNotificationsProps) {
  const { preview, registrationHref } = usePartnerNavigation()
  const { data } = useRegistration(!preview)
  const [readId, setReadId] = useState<string>()
  const status =
    preview === "submitted"
      ? "PENDING"
      : preview
        ? "NOT_SUBMITTED"
        : data?.verificationStatus
  const id = [
    preview ?? data?.partnerId,
    status,
    preview ? null : data?.submittedAt,
  ].join(":")
  const items: NotificationData[] = status
    ? [
        {
          id,
          title: "Account Registration",
          description: messages[status],
          unread: readId !== id,
          action: {
            href: registrationHref,
            label:
              status === "NOT_SUBMITTED"
                ? "Complete Registration"
                : "View Registration",
          },
        },
      ]
    : []
  return (
    <NotificationProvider
      items={items}
      onMarkRead={setReadId}
      onMarkAllRead={() => setReadId(id)}
    >
      {children}
    </NotificationProvider>
  )
}
