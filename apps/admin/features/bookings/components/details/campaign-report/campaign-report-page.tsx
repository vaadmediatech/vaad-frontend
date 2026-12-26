"use client"

import { isNotFoundError } from "@vaad/api-client"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SectionError } from "@vaad/ui/components/section-error"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { format, isValid, parseISO } from "date-fns"
import Link from "next/link"
import { useState } from "react"

import { campaignStatusDefinitions } from "@/constants/campaign-status"
import { adminRoutes } from "@/constants/navigation"
import { useAddCampaignImages } from "@/features/bookings/hooks/mutations/use-add-campaign-images"
import { useDeleteCampaignImage } from "@/features/bookings/hooks/mutations/use-delete-campaign-image"
import { useUpdateCampaignDeployment } from "@/features/bookings/hooks/mutations/use-update-campaign-deployment"
import { useCampaignReport } from "@/features/bookings/hooks/queries/use-campaign-report"
import type { CampaignImageDraft } from "@/features/bookings/types"

import { CampaignImageDialog } from "./campaign-image-dialog"
import { CampaignImages } from "./campaign-images"
import { MediaPartnerCampaignReport } from "./media-partner-campaign-report"

function dateLabel(value?: string) {
  if (!value) return "—"
  const date = parseISO(value)
  return isValid(date) ? format(date, "dd MMM yyyy") : "—"
}

export function CampaignReportPage({ id }: { id: string }) {
  const query = useCampaignReport(id)
  const report = query.data
  const addImages = useAddCampaignImages(id)
  const deleteImage = useDeleteCampaignImage(id)
  const updateDeployment = useUpdateCampaignDeployment(id)
  const [uploadOpen, setUploadOpen] = useState(false)
  const canUpload = report?.bookingStatus === "CONFIRMED"
  const entries = report
    ? [
        ["Booking ID", report.reference],
        [
          "Booking period",
          `${dateLabel(report.campaign.bookingPeriod.startDate)} – ${dateLabel(report.campaign.bookingPeriod.endDate)}`,
        ],
        ["Booking date", dateLabel(report.campaign.bookingDate)],
        ["Campaign status", report.campaign.campaignStatus],
        ["Board type", report.campaign.boardType],
        ["Board location", report.campaign.boardLocation],
        ["Media partner ID", report.campaign.partnerId],
      ]
    : []

  return (
    <>
      <DashboardPageHeader
        title="Campaign Report"
        backHref={adminRoutes.bookingDetails(id)}
        actions={
          report?.nextAction ? (
            <LoadingButton
              pending={updateDeployment.isPending}
              disabled={report.nextAction === "GO_LIVE" && !report.canGoLive}
              onClick={() =>
                updateDeployment.mutate(
                  report.nextAction === "COMPLETE" ? "COMPLETED" : "LIVE"
                )
              }
            >
              {report.nextAction === "COMPLETE" ? "Complete" : "Go live"}
            </LoadingButton>
          ) : undefined
        }
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading campaign report…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Campaign report"
          backHref={adminRoutes.bookings}
          backLabel="Back to bookings"
          onRetry={() => void query.refetch()}
        />
      ) : report ? (
        <div className="flex min-w-0 flex-col gap-4">
          <DashboardSection variant="outlined">
            <DashboardSectionHeader title="Campaign information" />
            <DashboardSectionContent>
              <DescriptionList className="sm:grid-cols-1">
                {entries.map(([label, value]) => (
                  <DescriptionListItem key={label ?? ""}>
                    <DescriptionListTerm>{label}</DescriptionListTerm>
                    <DescriptionListValue>
                      {label === "Campaign status" && value ? (
                        <StatusBadge
                          appearance="text"
                          status={value}
                          definitions={campaignStatusDefinitions}
                        />
                      ) : label === "Media partner ID" &&
                        value &&
                        report.campaign.mediaPartnerId ? (
                        <Link
                          className="text-primary underline"
                          href={adminRoutes.mediaPartnerDetails(
                            report.campaign.mediaPartnerId
                          )}
                        >
                          {value}
                        </Link>
                      ) : (
                        value || "—"
                      )}
                    </DescriptionListValue>
                  </DescriptionListItem>
                ))}
              </DescriptionList>
            </DashboardSectionContent>
          </DashboardSection>
          <DashboardSection variant="outlined">
            <DashboardSectionHeader
              title="Campaign images"
              action={
                canUpload ? (
                  <Button onClick={() => setUploadOpen(true)}>
                    Upload image
                  </Button>
                ) : undefined
              }
            />
            <DashboardSectionContent>
              <CampaignImages
                images={report.images}
                onUpload={canUpload ? () => setUploadOpen(true) : undefined}
                onDelete={
                  canUpload
                    ? async (imageId) => {
                        await deleteImage.mutateAsync(imageId)
                      }
                    : undefined
                }
              />
            </DashboardSectionContent>
          </DashboardSection>
          <MediaPartnerCampaignReport images={report.partnerImages} />
          <CampaignImageDialog
            open={uploadOpen}
            onOpenChange={setUploadOpen}
            pending={addImages.isPending}
            onAdd={async (image: CampaignImageDraft) => {
              await addImages.mutateAsync({
                images: image.urls,
                note: image.description || undefined,
              })
            }}
          />
        </div>
      ) : null}
    </>
  )
}
