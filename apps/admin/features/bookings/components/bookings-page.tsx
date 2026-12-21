import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { BookingChart } from "./booking-chart"
import { BookingMetrics } from "./booking-metrics"
import { BookingsTable } from "./bookings-table"

export function BookingsPage() {
  return (
    <>
      <DashboardPageHeader title="Bookings & Orders" />
      <BookingMetrics />
      <BookingChart />
      <BookingsTable />
    </>
  )
}
