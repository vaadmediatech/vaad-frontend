"use client"

import { downloadFileFromUrl } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { ShimmerImage } from "@vaad/ui/components/image"
import { Loading } from "@vaad/ui/components/loading"
import { toast } from "@vaad/ui/components/notify"
import { DownloadIcon, ImageIcon } from "lucide-react"
import { useState } from "react"

import {
  useCustomerBooking,
  useCustomerCampaignReport,
} from "@/features/bookings/hooks/queries/use-customer-bookings"

function QueryFailure({ message }: { message: string }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  )
}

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
  if (booking.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading booking…" />
      </div>
    )
  if (booking.isError) return <QueryFailure message={booking.error.message} />
  if (!booking.data.actions.canViewReport)
    return (
      <Alert variant="default">
        <AlertTitle>Campaign report unavailable</AlertTitle>
        <AlertDescription>
          This booking does not currently have a campaign report.
        </AlertDescription>
      </Alert>
    )
  if (query.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading campaign report…" />
      </div>
    )
  if (query.isError) return <QueryFailure message={query.error.message} />
  const report = query.data
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Campaign Report"
        backHref={`/dashboard/bookings/${bookingId}`}
        backLabel="Back to booking details"
        actions={
          <Button onClick={() => setAnalyticsOpen(true)}>View Analytics</Button>
        }
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Campaign images" />
        <DashboardSectionContent>
          {!report.available || report.images.length === 0 ? (
            <div className="grid min-h-48 content-center justify-items-center gap-2 text-center">
              <ImageIcon className="size-8 text-muted-foreground" />
              <p className="font-medium">
                Campaign images are not available yet
              </p>
              <p className="text-sm text-muted-foreground">
                Images will appear after the campaign has been deployed.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {report.images.map((item) => (
                <article
                  key={`${item.url}-${item.createdAt}`}
                  className="overflow-hidden rounded-lg border"
                >
                  <div className="relative aspect-[4/3] bg-muted">
                    <ShimmerImage
                      src={item.url}
                      alt={item.label || item.caption || "Campaign placement"}
                      className="size-full"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-medium shadow">
                      {report.campaign.boardType}
                    </span>
                    <Button
                      size="icon-sm"
                      variant="secondary"
                      className="absolute right-3 bottom-3"
                      aria-label={`Download ${item.label || "campaign image"}`}
                      onClick={async () => {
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
                      <DownloadIcon />
                    </Button>
                  </div>
                  <div className="space-y-1 p-3">
                    <p className="text-sm">{item.caption || item.label}</p>
                    {item.note && (
                      <p className="text-sm text-muted-foreground">
                        {item.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </DashboardSectionContent>
      </DashboardSection>
      <Dialog open={analyticsOpen} onOpenChange={setAnalyticsOpen}>
        <DialogContent>
          <DialogTitle>Campaign analytics</DialogTitle>
          <DialogDescription>
            Analytics are not available yet.
          </DialogDescription>
          <Alert variant="default">
            <AlertTitle>Analytics data is not connected</AlertTitle>
            <AlertDescription>
              Campaign analytics will appear when a supported data source is
              available. This integration is tracked in issue #86.
            </AlertDescription>
          </Alert>
        </DialogContent>
      </Dialog>
    </div>
  )
}
