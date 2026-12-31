"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Notice,
  NoticeActions,
  NoticeContent,
  NoticeDescription,
  NoticeHeader,
  NoticeTitle,
  NoticeToggle,
} from "@vaad/ui/components/notice"
import { Progress } from "@vaad/ui/components/progress"
import { SectionError } from "@vaad/ui/components/section-error"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import Link from "next/link"
import { useId, useState } from "react"

import { useRegistration } from "../hooks/queries/use-registration"
import type { PartnerRegistrationResponse } from "../types"
import { previewRegistration, submittedPreview } from "./registration-preview"

const statuses = {
  NOT_SUBMITTED: { label: "Incomplete", tone: "warning-soft" },
  REJECTED: { label: "Changes requested", tone: "danger" },
  PENDING: { label: "Under Review", tone: "info" },
} as const

export type RegistrationProgressNoticeProps = {
  preview?: "dashboard" | "submitted"
}

export function RegistrationProgressNotice({
  preview,
}: RegistrationProgressNoticeProps) {
  if (preview)
    return (
      <RegistrationSummary
        data={preview === "dashboard" ? previewRegistration : submittedPreview}
        preview
      />
    )
  return <LiveRegistrationSummary />
}

function LiveRegistrationSummary() {
  const query = useRegistration()
  if (query.data) return <RegistrationSummary data={query.data} />
  if (query.isError)
    return <SectionError onRetry={() => void query.refetch()} />
  return null
}

function RegistrationSummary({
  data,
  preview,
}: {
  data: PartnerRegistrationResponse
  preview?: boolean
}) {
  const contentId = useId()
  const [expanded, setExpanded] = useState(true)
  const status = data.verificationStatus
  if (status === "APPROVED") return null
  const submitted = status === "PENDING"
  const completedSteps = [
    data.sections
      ? data.sections.businessInformation !== "INCOMPLETE"
      : data.business.complete,
    data.sections
      ? data.sections.contactDetails !== "INCOMPLETE"
      : data.contacts.complete,
    data.locations.complete,
  ].filter(Boolean).length
  const progress = submitted ? 100 : Math.round((completedSteps / 3) * 100)
  const href = preview
    ? submitted
      ? "/onboarding?preview=submitted"
      : "/account-registration?preview=dashboard"
    : "/account-registration"
  const description = submitted
    ? "Your business information and documents are awaiting review."
    : status === "REJECTED"
      ? "Review the requested changes and update your registration before resubmitting."
      : data.canSubmit
        ? "Your registration is ready to submit."
        : "You’re almost there! Complete your media partner registration to provide your business details and required documents."
  return (
    <>
      <div className="fixed top-24 right-4 z-40 w-[min(28rem,calc(100vw-2rem))]">
        <Notice open variant="compact">
          <NoticeHeader layout="split">
            <NoticeTitle size="compact" className="min-w-0">
              {submitted
                ? "Registration Submitted"
                : "Complete Your Registration"}
            </NoticeTitle>
            <div className="flex shrink-0 items-center gap-2">
              <StatusBadge status={status} definitions={statuses} />
              <NoticeToggle
                expanded={expanded}
                controlsId={contentId}
                onClick={() => setExpanded((value) => !value)}
              />
            </div>
          </NoticeHeader>
          <NoticeContent open={expanded} id={contentId}>
            <NoticeDescription className="mt-2">
              {description}
            </NoticeDescription>
            <div className="mt-6 mb-1 flex justify-between text-xs">
              Registration progress
              <span className="font-medium">
                {submitted
                  ? "Submitted"
                  : progress
                    ? `${progress}% complete`
                    : "Not completed"}
              </span>
            </div>
            <Progress
              value={progress}
              aria-label="Registration progress"
              variant={submitted ? "primary" : "warning"}
            />
            <NoticeActions orientation="vertical" className="mt-5">
              <Button
                nativeButton={false}
                render={<Link href={href} />}
                variant="muted"
              >
                {submitted ? "View Registration" : "Complete Registration"}
              </Button>
            </NoticeActions>
          </NoticeContent>
        </Notice>
      </div>
      {!submitted && (
        <section
          data-expanded={expanded}
          className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-primary/5 p-6 data-[expanded=true]:mt-80 sm:data-[expanded=true]:mt-64"
        >
          <div>
            <h2 className="text-lg font-semibold">Get started</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Complete your profile to get your media partner account ready
            </p>
          </div>
          <Button nativeButton={false} render={<Link href={href} />}>
            Complete Registration
          </Button>
        </section>
      )}
    </>
  )
}
