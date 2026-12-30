"use client"

import { isNotFoundError } from "@vaad/api-client"
import { downloadFileFromUrl } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import {
  ImageGallery,
  ImageGalleryDownload,
  ImageGalleryThumbnail,
  ImageGalleryViewer,
} from "@vaad/ui/components/image-gallery"
import { Loading } from "@vaad/ui/components/loading"
import { toast } from "@vaad/ui/components/notify"
import { SectionError } from "@vaad/ui/components/section-error"
import { ImageIcon } from "lucide-react"
import type { Route } from "next"
import { useState } from "react"

import {
  useCustomerBooking,
  useCustomerCampaignReport,
} from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"

import { BookingActionUnavailable } from "./booking-action-unavailable"
import { CampaignAnalyticsDialog } from "./campaign-analytics-dialog"

export function CustomerCampaignReportPage({
  bookingId,
}: {
  bookingId: string
}) {
  const booking = useCustomerBooking(bookingId)
  const query = useCustomerCampaignReport(
    bookingId,
    booking.data?.actions.canViewReport ?? false
  )
  const [analyticsOpen, setAnalyticsOpen] = useState(false)
  const backHref = `/dashboard/bookings/${bookingId}` as Route

  if (booking.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Campaign Report"
          backHref={backHref}
          backLabel="Back to booking details"
        />
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading booking…"
        />
      </div>
    )

  if (booking.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Campaign Report"
          backHref={backHref}
          backLabel="Back to booking details"
        />
        <SectionError
          isNotFound={isNotFoundError(booking.error)}
          entityName="Booking"
          backHref={backHref}
          backLabel="Back to booking details"
          onRetry={() => void booking.refetch()}
        />
      </div>
    )

  if (!booking.data.actions.canViewReport)
    return (
      <BookingActionUnavailable
        pageTitle="Campaign Report"
        title="Campaign report unavailable"
        description="This booking does not currently have a campaign report."
        backHref={backHref}
      />
    )

  if (query.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Campaign Report"
          backHref={backHref}
          backLabel="Back to booking details"
        />
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading campaign report…"
        />
      </div>
    )

  if (query.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Campaign Report"
          backHref={backHref}
          backLabel="Back to booking details"
        />
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Campaign report"
          backHref={backHref}
          backLabel="Back to booking details"
          onRetry={() => void query.refetch()}
        />
      </div>
    )

  const report = query.data

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Campaign Report"
        backHref={backHref}
        backLabel="Back to booking details"
        actions={
          <Button onClick={() => setAnalyticsOpen(true)}>View Analytics</Button>
        }
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Campaign images" />
        <DashboardSectionContent>
          {!report.available || report.images.length === 0 ? (
            <EmptyState
              media={<ImageIcon className="size-8 text-muted-foreground" />}
              title="Campaign images are not available yet"
              description="Images will appear after the campaign has been deployed."
            />
          ) : (
            <ImageGallery
              images={report.images.map((item) => ({
                src: item.url,
                alt: item.label || item.caption || "Campaign placement",
                caption: item.caption || item.label,
              }))}
              onDownload={async (index) => {
                const item = report.images[index]
                if (!item) return
                try {
                  await downloadFileFromUrl(
                    item.downloadUrl,
                    item.label || `campaign-${bookingId}.jpg`
                  )
                } catch {
                  toast.error("Could not download this campaign image.")
                }
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {report.images.map((item, index) => (
                  <article key={`${item.url}-${item.createdAt}`}>
                    <div className="relative">
                      <ImageGalleryThumbnail
                        index={index}
                        className="aspect-video w-full"
                        action={
                          <ImageGalleryDownload
                            size="icon-sm"
                            variant="secondary"
                          />
                        }
                        actionPosition="bottom-right"
                        actionVisibility="always"
                      />
                      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-medium shadow">
                        {report.campaign.boardType}
                      </span>
                    </div>
                    <div className="space-y-1 pt-3">
                      <p className="text-sm">
                        {item.caption || item.label || "Campaign image"}
                      </p>
                      {item.note && (
                        <p className="text-sm text-muted-foreground">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
              <ImageGalleryViewer
                itemAction={
                  <ImageGalleryDownload size="icon-sm" variant="secondary" />
                }
              />
            </ImageGallery>
          )}
        </DashboardSectionContent>
      </DashboardSection>
      <CampaignAnalyticsDialog
        open={analyticsOpen}
        onOpenChange={setAnalyticsOpen}
        startDate={report.campaign.bookingPeriod.startDate}
        endDate={report.campaign.bookingPeriod.endDate}
      />
    </div>
  )
}
