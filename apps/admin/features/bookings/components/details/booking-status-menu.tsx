"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@vaad/ui/components/dropdown-menu"
import { Spinner } from "@vaad/ui/components/spinner"
import { CheckIcon, ChevronRightIcon, RocketIcon } from "lucide-react"

import { getEditableBookingStatuses } from "@/features/bookings/constants/status"
import { useUpdateBookingStatus } from "@/features/bookings/hooks/mutations/use-update-booking-status"
import type { BookingStatus, PaymentStatus } from "@/features/bookings/types"

export function BookingStatusMenu({
  id,
  status,
  paymentStatus,
}: {
  id: string
  status: BookingStatus
  paymentStatus?: PaymentStatus
}) {
  const mutation = useUpdateBookingStatus(id)
  const options = getEditableBookingStatuses(status, paymentStatus)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            className="w-full justify-start"
            disabled={!options.length || mutation.isPending}
          />
        }
      >
        {mutation.isPending ? (
          <Spinner />
        ) : (
          <RocketIcon className="size-5 text-primary" />
        )}
        Change status
        <ChevronRightIcon className="ml-auto size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="right" align="start" className="w-40">
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => {
              if (option.value !== status) mutation.mutate(option.value)
            }}
          >
            {option.label}
            {option.value === status && <CheckIcon className="ml-auto" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
