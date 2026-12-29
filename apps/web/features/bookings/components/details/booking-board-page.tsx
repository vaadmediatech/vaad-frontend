"use client"

import { formatDate } from "@vaad/lib"
import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { ShimmerImage } from "@vaad/ui/components/image"
import { Loading } from "@vaad/ui/components/loading"

import { useCustomerBooking } from "@/features/bookings/hooks/queries/use-customer-bookings"

function QueryFailure({ message }: { message: string }) {
  return (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  )
}

export function CustomerBookingBoardPage({ bookingId }: { bookingId: string }) {
  const query = useCustomerBooking(bookingId)
  if (query.isPending)
    return (
      <div className="grid min-h-60 place-items-center">
        <Loading label="Loading board details…" />
      </div>
    )
  if (query.isError) return <QueryFailure message={query.error.message} />
  const booking = query.data
  if (!booking.actions.canViewBoard)
    return (
      <Alert variant="default">
        <AlertTitle>Board details unavailable</AlertTitle>
        <AlertDescription>
          Board details are not available for this booking.
        </AlertDescription>
      </Alert>
    )
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Board Details"
        backHref={`/dashboard/bookings/${bookingId}`}
        backLabel="Back to booking details"
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title={booking.billboard.productName} />
        <DashboardSectionContent>
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(15rem,0.8fr)]">
            {booking.billboard.photos[0] ? (
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                <ShimmerImage
                  src={booking.billboard.photos[0]}
                  alt={booking.billboard.productName}
                  className="size-full"
                />
              </div>
            ) : (
              <div className="grid aspect-[4/3] place-items-center rounded-lg bg-muted text-sm text-muted-foreground">
                No board photo available
              </div>
            )}
            <dl className="divide-y">
              <Detail label="Media type" value={booking.billboard.mediaType} />
              <Detail label="Size" value={booking.billboard.size} />
              <Detail label="Location" value={booking.billboard.location} />
              <Detail label="Address" value={booking.billboard.address} />
              <Detail label="Campaign" value={booking.campaign.label} />
              <Detail
                label="Campaign period"
                value={`${formatDate(booking.campaign.startDate)} – ${formatDate(booking.campaign.endDate)}`}
              />
            </dl>
          </div>
          {booking.billboard.photos.length > 1 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {booking.billboard.photos.slice(1).map((photo) => (
                <div
                  key={photo}
                  className="aspect-video overflow-hidden rounded-md"
                >
                  <ShimmerImage
                    src={photo}
                    alt={booking.billboard.productName}
                    className="size-full"
                  />
                </div>
              ))}
            </div>
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value || "—"}</dd>
    </div>
  )
}
