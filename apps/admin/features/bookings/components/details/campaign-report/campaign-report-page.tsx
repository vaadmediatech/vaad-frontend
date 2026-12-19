"use client"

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
import { SectionError } from "@vaad/ui/components/section-error"
import { format, isValid, parseISO } from "date-fns"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import { useBookingDetails } from "../../../hooks/queries/use-bookings"
import {
  CampaignImageDialog,
  type CampaignImageDraft,
} from "./campaign-image-dialog"
import { CampaignImages } from "./campaign-images"
import { MediaPartnerCampaignReport } from "./media-partner-campaign-report"

function dateLabel(value?: string) {
  if (!value) return "—"
  const date = parseISO(value)
  return isValid(date) ? format(date, "dd MMM yyyy") : "—"
}

export function CampaignReportPage({ id }: { id: string }) {
  const query = useBookingDetails(id)
  const booking = query.data
  const [uploadOpen, setUploadOpen] = useState(false)
  const [images, setImages] = useState<CampaignImageDraft[]>([])

  const entries = booking
    ? [
        ["Booking ID", booking.reference],
        [
          "Booking period",
          `${dateLabel(booking.startDate)} – ${dateLabel(booking.endDate)}`,
        ],
        ["Booking date", dateLabel(booking.createdAt)],
        ["Campaign status", booking.deploymentStatus?.replaceAll("_", " ")],
        ["Board type", booking.board?.mediaType],
        ["Board location", booking.board?.location],
        ["Media partner ID", booking.board?.partnerId],
      ]
    : []

  return (
    <>
      <DashboardPageHeader
        title="Campaign Report"
        backHref={adminRoutes.bookingDetails(id)}
        actions={
          <Button disabled>
            {booking?.deploymentStatus === "LIVE" ? "Complete" : "Go live"}
          </Button>
        }
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading campaign report…"
        />
      ) : query.isError ? (
        <SectionError onRetry={() => void query.refetch()} />
      ) : booking ? (
        <div className="flex min-w-0 flex-col gap-4">
          <DashboardSection variant="outlined">
            <DashboardSectionHeader title="Campaign information" />
            <DashboardSectionContent>
              <DescriptionList className="sm:grid-cols-1">
                {entries.map(([label, value]) => (
                  <DescriptionListItem key={label ?? ""}>
                    <DescriptionListTerm>{label}</DescriptionListTerm>
                    <DescriptionListValue>{value || "—"}</DescriptionListValue>
                  </DescriptionListItem>
                ))}
              </DescriptionList>
            </DashboardSectionContent>
          </DashboardSection>
          <DashboardSection variant="outlined">
            <DashboardSectionHeader
              title="Campaign images"
              action={
                <Button onClick={() => setUploadOpen(true)}>
                  Upload image
                </Button>
              }
            />
            <DashboardSectionContent>
              <CampaignImages
                images={images}
                onUpload={() => setUploadOpen(true)}
              />
            </DashboardSectionContent>
          </DashboardSection>
          <MediaPartnerCampaignReport />
          <CampaignImageDialog
            open={uploadOpen}
            onOpenChange={setUploadOpen}
            onAdd={(image) => setImages((current) => [...current, image])}
          />
        </div>
      ) : null}
    </>
  )
}
