"use client"

import { Loading } from "@vaad/ui/components/loading"
import { NotificationItem } from "@vaad/ui/components/notification"
import { SectionError } from "@vaad/ui/components/section-error"
import type { Route } from "next"
import Link from "next/link"

import { useRegistration } from "../hooks/queries/use-registration"
import type { PartnerVerificationStatus } from "../types"
import type { RegistrationProgressNoticeProps } from "./registration-progress-notice"

const messages = {
  NOT_SUBMITTED:
    "Complete your business registration to submit it for verification.",
  PENDING: "Your registration is under review.",
  APPROVED: "Your business registration has been verified.",
  REJECTED: "Review the requested changes to your registration.",
} satisfies Record<PartnerVerificationStatus, string>

export type RegistrationNotificationProps = RegistrationProgressNoticeProps & {
  href: Route
}

export function RegistrationNotification({
  preview,
  href,
}: RegistrationNotificationProps) {
  if (preview)
    return (
      <RegistrationUpdate
        href={href}
        status={preview === "submitted" ? "PENDING" : "NOT_SUBMITTED"}
      />
    )
  return <LiveRegistrationUpdate href={href} />
}

function LiveRegistrationUpdate({ href }: { href: Route }) {
  const query = useRegistration()
  if (query.data)
    return (
      <RegistrationUpdate href={href} status={query.data.verificationStatus} />
    )
  if (query.isError)
    return <SectionError onRetry={() => void query.refetch()} />
  return <Loading label="Loading registration status…" />
}

function RegistrationUpdate({
  href,
  status,
}: {
  href: Route
  status: PartnerVerificationStatus
}) {
  return (
    <Link href={href}>
      <NotificationItem
        title="Account Registration"
        description={messages[status]}
      />
    </Link>
  )
}
