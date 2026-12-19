"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { bookingKeys } from "../../constants/queries"
import { updateBookingStatus } from "../../services/api"
import type { BookingStatus } from "../../types"

export function useUpdateBookingStatus(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (status: BookingStatus) => updateBookingStatus(id, status),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: bookingKeys.all })
    },
  })
}
