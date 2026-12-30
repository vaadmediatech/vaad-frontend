import { Alert, AlertDescription, AlertTitle } from "@vaad/ui/components/alert"

import type { CustomerBookingDetails } from "@/features/bookings/types"
import { getBookingCallout } from "@/features/bookings/utils/display"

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
