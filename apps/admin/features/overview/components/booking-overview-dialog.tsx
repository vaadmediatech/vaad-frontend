"use client"

import { formatNumber } from "@vaad/lib"
import { Button, buttonVariants } from "@vaad/ui/components/button"
import {
  type DateRange,
  DateRangePicker,
} from "@vaad/ui/components/date-range-picker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { DonutChart } from "@vaad/ui/components/donut-chart"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { SectionError } from "@vaad/ui/components/section-error"
import { Separator } from "@vaad/ui/components/separator"
import { StatusIndicator } from "@vaad/ui/components/status-indicator"
import Link from "next/link"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import { bookingSegments } from "../constants/bookings"
import { useBookingOverview } from "../hooks/queries/use-booking-overview"
import { BookingSkeleton } from "./overview-skeletons"

export function BookingOverviewDialog() {
  // UI-only until the booking overview endpoint supports date filters.
  const [dateRange, setDateRange] = useState<DateRange>()
  const query = useBookingOverview()
  const data = query.data
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="link" />}>
        View report
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Booking Overview</DialogTitle>
          <DialogDescription className="sr-only">
            All bookings grouped by their current status.
          </DialogDescription>
        </DialogHeader>
        <Separator />
        <div className="grid min-w-0 gap-3 sm:flex sm:items-center sm:justify-end">
          <div className="min-w-0 sm:flex-1">
            <DateRangePicker
              value={dateRange}
              onValueChange={setDateRange}
              placeholder="Date range"
            />
          </div>
          <Link
            href={adminRoutes.bookings}
            className={buttonVariants({ className: "w-full sm:w-auto" })}
          >
            View bookings
          </Link>
        </div>
        {query.isPending ? (
          <BookingSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : !data?.total ? (
          <EmptyState
            title="No bookings yet"
            description="Your booking breakdown will appear here once bookings are created."
          />
        ) : (
          <>
            <DonutChart
              label="Total bookings"
              total={data.total}
              formatValue={formatNumber}
              data={bookingSegments.map((segment) => ({
                key: segment.key,
                label: segment.label,
                value: data[segment.key],
                color: segment.color,
              }))}
            />
            <ul className="space-y-4">
              {bookingSegments.map((segment) => (
                <li
                  key={segment.key}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <StatusIndicator shape="square" variant={segment.variant} />
                    {segment.label}
                  </span>
                  <span className="tabular-nums">
                    {formatNumber(data[segment.key])}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
