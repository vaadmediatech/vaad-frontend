"use client"

import { isNotFoundError } from "@vaad/api-client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import type { Route } from "next"

import { useCustomerBooking } from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"

import { BookingBoardAssets } from "./booking-board-assets"
import { BookingBoardInformation } from "./booking-board-information"
import { BookingBoardLocation } from "./booking-board-location"

export function CustomerBookingBoardPage({ bookingId }: { bookingId: string }) {
  const query = useCustomerBooking(bookingId)
  const board = query.data?.billboard

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Board details"
        backHref={`/dashboard/bookings/${bookingId}` as Route}
        backLabel="Back to booking details"
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading board details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Board"
          backHref={`/dashboard/bookings/${bookingId}` as Route}
          backLabel="Back to booking details"
          onRetry={() => void query.refetch()}
        />
      ) : query.data && board && query.data.actions.canViewBoard ? (
        <div className="flex min-w-0 flex-col gap-4">
          <BookingBoardInformation board={board} />
          <BookingBoardAssets photos={board.photos} name={board.productName} />
          <BookingBoardLocation
            address={board.address}
            location={board.location}
          />
        </div>
      ) : (
        <EmptyState
          title="Board details unavailable"
          description="Board details are not available for this booking."
        />
      )}
    </div>
  )
}
