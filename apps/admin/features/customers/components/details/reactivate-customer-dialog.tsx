"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { UserRoundCheckIcon } from "lucide-react"

import { useReactivateCustomer } from "../../hooks/mutations/use-manage-customer"

export function ReactivateCustomerDialog({
  id,
  open,
  onOpenChange,
}: {
  id: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const mutation = useReactivateCustomer(id)
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Reactivate account?"
      icon={<UserRoundCheckIcon />}
      destructive={false}
      description="The customer will regain their previous account status and receive an email confirming reactivation."
      confirmLabel="Reactivate account"
      onConfirm={async () => {
        await mutation.mutateAsync()
      }}
    />
  )
}
