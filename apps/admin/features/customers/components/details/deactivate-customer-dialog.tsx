"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Dialog, DialogContent, DialogTitle } from "@vaad/ui/components/dialog"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import { UserRoundXIcon } from "lucide-react"

import { useDeactivateCustomer } from "../../hooks/mutations/use-manage-customer"
import { useCustomerReasons } from "../../hooks/queries/use-customers"

export function DeactivateCustomerDialog({
  id,
  open,
  onOpenChange,
}: {
  id: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const reasons = useCustomerReasons(open)
  const mutation = useDeactivateCustomer(id)
  if (!reasons.data) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogTitle>Deactivate account?</DialogTitle>
          {reasons.isError ? (
            <SectionError onRetry={() => void reasons.refetch()} />
          ) : (
            <Loading variant="spinner" label="Loading reasons…" />
          )}
        </DialogContent>
      </Dialog>
    )
  }
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Deactivate account?"
      icon={<UserRoundXIcon />}
      descriptionClassName="max-w-none"
      description={
        <>
          <span className="block text-left font-semibold">
            What happens next?
          </span>
          <span className="mt-2 block text-left">
            • The customer will no longer be able to access their account.
            <br />
            • Their booking and payment history will be retained.
            <br />• The account can be reactivated by an admin later.
          </span>
        </>
      }
      confirmLabel="Deactivate account"
      reason={{
        label: "Reason for deactivation",
        options: reasons.data.filter(
          (reason) => !reason.needsNote && reason.value !== "CUSTOM"
        ),
        customReasonValue: "CUSTOM",
      }}
      onConfirm={async ({ reasonValue, note }) => {
        if (!reasonValue) throw new Error("A reason is required.")
        await mutation.mutateAsync({
          reason: reasonValue,
          ...(note ? { note } : {}),
        })
      }}
    />
  )
}
