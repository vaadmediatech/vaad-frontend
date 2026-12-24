"use client"

import { useAutoReset } from "@vaad/hooks/use-auto-reset"
import { StatusSelect } from "@vaad/ui/components/status-select"

import {
  bookingStatusDefinitions,
  getEditableBookingStatuses,
} from "../constants/status"
import { useUpdateBookingStatus } from "../hooks/mutations/use-update-booking-status"
import type { BookingRow } from "../types"

export function BookingStatusSelect({
  booking,
  menuClassName,
}: {
  booking: BookingRow
  menuClassName?: string
}) {
  const mutation = useUpdateBookingStatus(booking.bookingId)
  useAutoReset({ active: mutation.isSuccess, onReset: mutation.reset })
  const options = getEditableBookingStatuses(
    booking.bookingStatus,
    booking.paymentStatus
  )

  return (
    <StatusSelect
      value={booking.bookingStatus || "unknown"}
      options={options}
      definitions={bookingStatusDefinitions}
      label={`Change booking status, current status ${booking.bookingStatus || "unknown"}`}
      menuClassName={menuClassName}
      disabled={!options.length}
      pending={mutation.isPending}
      success={mutation.isSuccess}
      onChange={(status) => {
        if (status !== booking.bookingStatus) mutation.mutate(status)
      }}
    />
  )
}
