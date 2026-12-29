"use client"

import { BookingStats } from "./booking-stats"
import { BookingsTable } from "./bookings-table"

export function BookingsList() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">My Bookings</h1>
      <BookingStats />
      <BookingsTable />
    </div>
  )
}
