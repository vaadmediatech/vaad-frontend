"use client"

import { Button } from "@vaad/ui/components/button"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { CheckCircle2Icon, FileCheck2Icon } from "lucide-react"
import Link from "next/link"

import type { PartnerRegistrationResponse } from "../types"

export type RegistrationSubmittedProps = {
  registration: PartnerRegistrationResponse
  preview?: boolean
}
export function RegistrationSubmitted({
  registration,
  preview,
}: RegistrationSubmittedProps) {
  const approved = registration.verificationStatus === "APPROVED"
  const rejected = registration.verificationStatus === "REJECTED"

  return (
    <main className="grid min-h-screen place-items-center bg-surface-100 px-4 py-10">
      <div className="w-full max-w-155">
        <section className="w-full rounded-2xl border border-muted bg-card p-6 sm:px-12 sm:py-10">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-success/10 text-success">
              {approved ? <CheckCircle2Icon /> : <FileCheck2Icon />}
            </div>
            <h1 className="text-xl font-semibold">
              {approved
                ? "Registration Verified"
                : rejected
                  ? "Registration Needs Changes"
                  : "Registration Submitted"}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {approved
                ? "Your business registration has been verified."
                : rejected
                  ? "Your registration needs changes before it can be approved."
                  : "Thank you for registering as a VAAD media partner. Your business information and documents are awaiting review."}
            </p>
            <div className="mt-3 flex justify-center">
              <StatusBadge
                status={registration.verificationStatus}
                definitions={headerStatusDefinitions}
              />
            </div>
          </div>

          <div className="space-y-3">
            <StatusRow
              label="Business information"
              value={
                registration.sections?.businessInformation ??
                (registration.business.complete ? "SUBMITTED" : "INCOMPLETE")
              }
            />
            <StatusRow
              label="Contact details"
              value={
                registration.sections?.contactDetails ??
                (registration.contacts.complete ? "SUBMITTED" : "INCOMPLETE")
              }
            />
            <StatusRow
              label="Document verification"
              value={
                registration.sections?.documentVerification ??
                registration.verificationStatus
              }
            />
          </div>

          {registration.verificationNote && (
            <p className="mt-5 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
              {registration.verificationNote}
            </p>
          )}

          <p className="mt-10 text-center text-sm">
            {approved
              ? "Your registration is verified and ready for the next steps."
              : rejected
                ? "Update the requested details from your dashboard to submit your registration again."
                : "We’ll notify you when your registration status changes"}
          </p>
        </section>
        <Button
          nativeButton={false}
          render={<Link href={preview ? "/?preview=submitted" : "/"} />}
          size="spacious"
          className="mx-auto mt-14 flex w-46"
        >
          Go to Dashboard
        </Button>
      </div>
    </main>
  )
}

const statusDefinitions = {
  SUBMITTED: { label: "Submitted", tone: "success" },
  COMPLETE: { label: "Complete", tone: "success" },
  APPROVED: { label: "Approved", tone: "success" },
  PENDING: { label: "Pending", tone: "warning" },
  NOT_SUBMITTED: { label: "Not submitted", tone: "neutral" },
  INCOMPLETE: { label: "Incomplete", tone: "neutral" },
  REJECTED: { label: "Rejected", tone: "danger" },
} as const

const headerStatusDefinitions = {
  APPROVED: { label: "Verified", tone: "success" },
  PENDING: { label: "Pending Verification", tone: "warning" },
  REJECTED: { label: "Changes requested", tone: "danger" },
  NOT_SUBMITTED: { label: "Not submitted", tone: "neutral" },
} as const

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm text-grey-400">
      <span>{label}</span>
      <StatusBadge
        status={value}
        definitions={statusDefinitions}
        className="min-w-22"
      />
    </div>
  )
}
