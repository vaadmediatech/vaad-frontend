"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Trash2Icon } from "lucide-react"

import { useDeleteCustomer } from "../../hooks/mutations/use-manage-customer"
import type { CustomerDetails } from "../../types"

export function DeleteCustomerDialog({
  customer,
  open,
  onOpenChange,
}: {
  customer: CustomerDetails
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const mutation = useDeleteCustomer(customer.customerId)
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}

      title="Delete customer?"
      icon={<Trash2Icon />}
      descriptionClassName="max-w-none"
      description={
        <>
          <span className="block">
            Are you sure you want to delete {customer.name || customer.email}'s
            account? This action cannot be undone.
          </span>

          <span className="mt-3 block text-xs text-muted-foreground">
            Consider deactivating the account instead if you need to preserve
            booking and transaction history.
          </span>
        </>
      }
      confirmLabel="Delete customer"
      onConfirm={async () => {
        await mutation.mutateAsync()
      }}
    />
  )
}
