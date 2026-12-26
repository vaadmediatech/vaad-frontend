"use client"

import { isNotFoundError } from "@vaad/api-client"
import { Avatar, AvatarFallback, AvatarImage } from "@vaad/ui/components/avatar"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { SectionError } from "@vaad/ui/components/section-error"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { getInitials } from "@vaad/ui/lib/utils"
import {
  CheckIcon,
  Trash2Icon,
  UserRoundCheckIcon,
  UserRoundXIcon,
} from "lucide-react"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import { usePartnerActions } from "../hooks/mutations/use-partner-actions"
import {
  usePartnerReasons,
  usePartnerRegistration,
} from "../hooks/queries/use-partner-registration"
import { PartnerBoards } from "./details/partner-boards"
import { PartnerBusinessInformation } from "./details/partner-business-information"
import { PartnerDeclineDialog } from "./details/partner-decline-dialog"

const accountDefinitions = {
  ACTIVE: { label: "Active", tone: "success" },
  SUSPENDED: { label: "Suspended", tone: "danger" },
  AWAITING_EMAIL_VERIFICATION: {
    label: "Awaiting email verification",
    tone: "warning",
  },
} as const

export function MediaPartnerDetails({ code: id }: { code: string }) {
  const query = usePartnerRegistration(id)
  const reasons = usePartnerReasons(true)
  const actions = usePartnerActions(query.data?.partnerId ?? id)

  const [action, setAction] = useState<
    "suspend" | "reactivate" | "delete" | "approve" | "decline" | null
  >(null)
  const partner = query.data

  const hasPendingDocuments =
    !!partner &&
    Object.values(partner.business.documents).some(
      (document) => document?.review?.status === "PENDING"
    )
  const rejectedDocument =
    partner &&
    Object.values(partner.business.documents).some(
      (document) => document?.review?.status === "REJECTED"
    )
  return (
    <>
      <DashboardPageHeader
        title={
          partner?.verificationStatus === "PENDING"
            ? "Review application"
            : "Details"
        }
        backHref={adminRoutes.mediaPartners}
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading partner details…"
        />
      ) : query.isFetching && !partner ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading partner details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Media partner"
          backHref={adminRoutes.mediaPartners}
          backLabel="Back to media partners"
          onRetry={() => void query.refetch()}
        />
      ) : (
        partner && (
          <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
            <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
              <div className="flex flex-col items-center gap-2 text-center">
                <Avatar size="xl">
                  {partner.business.logo?.url && (
                    <AvatarImage src={partner.business.logo.url} alt="" />
                  )}
                  <AvatarFallback tone="success">
                    {getInitials(partner.fullName || partner.email, "—")}
                  </AvatarFallback>
                </Avatar>
                <h2 className="font-semibold">
                  {partner.fullName || partner.email}
                </h2>
                <StatusBadge
                  status={partner.accountStatus}
                  definitions={accountDefinitions}
                />
              </div>
              {reasons.isError && (
                <SectionError onRetry={() => void reasons.refetch()} />
              )}
              <div className="mt-4">
                <ManageCollapsible
                  actions={[
                    ...(partner.canSuspend
                      ? [
                          {
                            id: "suspend",
                            label: "Suspend account",
                            icon: <UserRoundXIcon />,
                            disabled: !reasons.data,
                            onSelect: () => setAction("suspend"),
                          },
                        ]
                      : []),
                    ...(partner.canReactivate
                      ? [
                          {
                            id: "reactivate",
                            label: "Reactivate account",
                            icon: <UserRoundCheckIcon />,
                            onSelect: () => setAction("reactivate"),
                          },
                        ]
                      : []),
                    {
                      id: "delete",
                      label: "Delete",
                      icon: <Trash2Icon />,
                      disabled: !reasons.data,
                      onSelect: () => setAction("delete"),
                    },
                  ]}
                />
              </div>
            </aside>
            <div className="flex min-w-0 flex-col gap-4">
              <PartnerBusinessInformation
                partner={partner}
                applicationActions={
                  (partner.verificationStatus === "PENDING" ||
                    partner.canDecline ||
                    partner.canApprove) && (
                    <div className="flex flex-wrap justify-end gap-3 pt-5">
                      <Button
                        variant="outline-destructive"
                        disabled={!partner.canDecline || hasPendingDocuments}
                        onClick={() => setAction("decline")}
                      >
                        Decline application
                      </Button>
                      <Button
                        disabled={!partner.canApprove || hasPendingDocuments}
                        onClick={() => setAction("approve")}
                      >
                        Approve application
                      </Button>
                    </div>
                  )
                }
              />
              {partner.verificationStatus === "APPROVED" &&
                partner.accountStatus === "ACTIVE" && (
                  <PartnerBoards id={partner.partnerId} />
                )}
            </div>
            <ConfirmDialog
              open={action === "suspend"}
              onOpenChange={(open) => !open && setAction(null)}
              title="Suspend media partner"
              icon={<UserRoundXIcon />}
              confirmLabel="Suspend account"
              description={`Suspend ${partner.business.businessName || partner.fullName}? They will lose account access and cannot manage listings. Existing boards, bookings and transactions will be kept.`}
              reason={{
                label: "Reason for suspension",
                options: (reasons.data?.suspension ?? []).filter(
                  (item) => item.value !== "CUSTOM"
                ),
                customReasonValue: "CUSTOM",
              }}
              onConfirm={async ({ reasonValue, note }) => {
                if (!reasonValue) throw new Error("Reason required")
                await actions.suspend.mutateAsync({ reason: reasonValue, note })
              }}
            />
            <ConfirmDialog
              open={action === "delete"}
              onOpenChange={(open) => !open && setAction(null)}
              title="Delete media partner"
              icon={<Trash2Icon />}
              confirmLabel="Yes, delete"
              description={`Delete ${partner.business.businessName || partner.fullName}? Deletion prevents account access. Outstanding bookings must be resolved first.`}
              reason={{
                label: "Reason for deletion",
                options: (reasons.data?.deletion ?? []).filter(
                  (item) => item.value !== "CUSTOM"
                ),
                customReasonValue: "CUSTOM",
              }}
              onConfirm={async ({ reasonValue, note }) => {
                if (!reasonValue) throw new Error("Reason required")
                await actions.remove.mutateAsync({ reason: reasonValue, note })
              }}
            />
            <ConfirmDialog
              open={action === "reactivate"}
              onOpenChange={(open) => !open && setAction(null)}
              title="Reactivate account?"
              icon={<UserRoundCheckIcon />}
              description="The partner will regain access to their account."
              confirmLabel="Reactivate"
              destructive={false}
              onConfirm={async () => {
                await actions.reactivate.mutateAsync()
              }}
            />
            <ConfirmDialog
              open={action === "approve"}
              onOpenChange={(open) => !open && setAction(null)}
              title="Approve application?"
              icon={<CheckIcon />}
              description="Approve this application and activate the partner's business registration."
              confirmLabel="Approve application"
              destructive={false}
              onConfirm={async () => {
                if (!partner.canApprove || hasPendingDocuments)
                  throw new Error("Approval unavailable")
                await actions.verify.mutateAsync({ status: "APPROVED" })
              }}
            />
            <PartnerDeclineDialog
              open={action === "decline"}
              onOpenChange={(open) => !open && setAction(null)}
              hasRejectedDocument={!!rejectedDocument}
              pending={actions.verify.isPending}
              onDecline={async (note) => {
                if (!partner.canDecline || hasPendingDocuments)
                  throw new Error("Decline unavailable")
                await actions.verify.mutateAsync({ status: "REJECTED", note })
              }}
            />
          </div>
        )
      )}
    </>
  )
}
