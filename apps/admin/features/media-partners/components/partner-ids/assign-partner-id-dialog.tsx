"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Field, FieldLabel } from "@vaad/ui/components/field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { useId, useState } from "react"

import { useAssignPartnerId } from "../../hooks/mutations/use-partner-id-actions"
import { usePartnerAssignmentOptions } from "../../hooks/queries/use-partner-ids"
import type { PartnerId } from "../../types"

export function AssignPartnerIdDialog({
  partnerId,
  open,
  onOpenChange,
}: {
  partnerId: PartnerId
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const id = useId()
  const partners = usePartnerAssignmentOptions(open)
  const mutation = useAssignPartnerId(partnerId._id)
  const [value, setValue] = useState("")
  const [selectedOption, setSelectedOption] = useState<{
    value: string
    label: string
  }>()
  const options = (partners.data ?? []).map((partner) => ({
    value: partner._id,
    label: `${partner.businessName ?? "------"} · ${partner.email}`,
  }))

  function handleOpenChange(next: boolean) {
    if (mutation.isPending) return
    if (!next) {
      setValue("")
      setSelectedOption(undefined)
    }
    onOpenChange(next)
  }

  async function handleAssign() {
    try {
      await mutation.mutateAsync(value)
      handleOpenChange(false)
    } catch {
      // The mutation hook reports request failures and keeps the dialog open.
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {open && (
        <DialogContent variant="form" showCloseButton={!mutation.isPending}>
          <div className="border-b border-border pr-8 pb-3">
            <DialogTitle>Assign Media Partner ID</DialogTitle>
          </div>
          <div className="flex flex-col gap-4">
            <p>
              Assign <strong>{partnerId.code}</strong> to an existing media
              partner.
            </p>
            <Field>
              <FieldLabel htmlFor={`${id}-partner`}>Media partner</FieldLabel>
              <SearchableSelect
                id={`${id}-partner`}
                options={options}
                value={value}
                onChange={(next) => {
                  setValue(next)
                  setSelectedOption(
                    options.find((option) => option.value === next)
                  )
                }}
                selectedOption={selectedOption}
                placeholder="Select a media partner"
                searchPlaceholder="Search partners"
                emptyText="No media partners found."
                loading={partners.isPending}
                error={
                  partners.isError
                    ? "Unable to load media partners."
                    : undefined
                }
                onRetry={() => void partners.refetch()}
              />
            </Field>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={mutation.isPending}
                onClick={() => handleOpenChange(false)}
              >
                Cancel
              </Button>
              <LoadingButton
                type="button"
                pending={mutation.isPending}
                disabled={!value}
                onClick={() => void handleAssign()}
              >
                Assign ID
              </LoadingButton>
            </DialogFooter>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
