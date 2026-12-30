import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"

import type { CustomerBookingDetails } from "@/features/dashboard/bookings/types"
import { getBookingCallout } from "@/features/dashboard/bookings/utils/display"

export function BookingStatusCallout({
  booking,
}: {
  booking: Pick<CustomerBookingDetails, "bookingStatus">
}) {
  const callout = getBookingCallout(booking)

  return (
    <Alert variant={callout.variant} size="callout">
      <AlertTitle>{callout.title}</AlertTitle>
      <AlertDescription>{callout.text}</AlertDescription>
    </Alert>
  )
}
