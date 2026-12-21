"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { updateBookingStatus } from "@/features/bookings/services/api"
import type { BookingStatus } from "@/features/bookings/types"

export function useUpdateBookingStatus(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (status: BookingStatus) => updateBookingStatus(id, status),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: bookingKeys.all })
    },
  })
}
