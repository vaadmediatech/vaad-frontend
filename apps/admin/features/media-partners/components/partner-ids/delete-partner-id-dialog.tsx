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
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import { PlusIcon, Trash2Icon } from "lucide-react"
import { useId, useState } from "react"

import { useDeletePartnerId } from "../../hooks/mutations/use-partner-id-actions"
import { usePartnerIdOptions } from "../../hooks/queries/use-partner-ids"
import type { PartnerId } from "../../types"
import { PartnerIdFormDialog } from "./partner-id-form-dialog"

export function DeletePartnerIdDialog({
  partnerId,
  open,
  onOpenChange,
}: {
  partnerId: PartnerId
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const id = useId()
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebouncedSearch(search)
  const [reassignTo, setReassignTo] = useState("")
  const [selectedOption, setSelectedOption] = useState<{
    value: string
    label: string
  }>()
  const [createOpen, setCreateOpen] = useState(false)
  const optionsQuery = usePartnerIdOptions(
    {
      search: debouncedSearch || undefined,
      exclude: partnerId._id,
    },
    open && partnerId.boardCount > 0
  )
  const mutation = useDeletePartnerId(partnerId._id)
  const options = (optionsQuery.data ?? []).map((option) => ({
    value: option._id,
    label: option.code,
  }))

  function selectCreatedPartnerId(created: PartnerId) {
    setReassignTo(created._id)
    setSelectedOption({ value: created._id, label: created.code })
    setCreateOpen(false)
  }

  function handleOpenChange(next: boolean) {
    if (mutation.isPending) return
    if (!next) {
      setReassignTo("")
      setSelectedOption(undefined)
      setSearch("")
      setCreateOpen(false)
    }
    onOpenChange(next)
  }

  async function handleDelete() {
    try {
      await mutation.mutateAsync(
        partnerId.boardCount > 0 ? reassignTo : undefined
      )
      handleOpenChange(false)
    } catch {
      // The mutation hook reports request failures and leaves the dialog open.
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        {open && (
          <DialogContent variant="form" showCloseButton={!mutation.isPending}>
            <div className="border-b border-border pr-8 pb-3">
              <DialogTitle>Delete Media Partner ID</DialogTitle>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                  <Trash2Icon aria-hidden="true" className="size-5" />
                </div>
                <p>
                  {partnerId.boardCount > 0
                    ? "Deleting this ID requires you to transfer its associated billboards to another Media Partner ID first."
                    : "Are you sure you want to delete this Media Partner ID? This action cannot be undone."}
                </p>
              </div>
              <div className="space-y-2 text-sm">
                <p className="font-semibold">ID: {partnerId.code}</p>
                <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2">
                  <dt className="text-muted-foreground">Current Partner:</dt>
                  <dd className="text-right">
                    {partnerId.partner?.businessName ?? "Unassigned"}
                  </dd>
                  <dt className="text-muted-foreground">
                    Associated Billboards:
                  </dt>
                  <dd>{partnerId.boardCount} boards</dd>
                </dl>
              </div>
              {partnerId.boardCount > 0 && (
                <Field>
                  <FieldLabel htmlFor={`${id}-destination`}>
                    Reassign billboards to
                  </FieldLabel>
                  <SearchableSelect
                    id={`${id}-destination`}
                    options={options}
                    value={reassignTo}
                    onChange={(value) => {
                      setReassignTo(value)
                      setSelectedOption(
                        options.find((option) => option.value === value)
                      )
                    }}
                    selectedOption={selectedOption}
                    placeholder="Select a Media Partner ID"
                    searchPlaceholder="Search Partner IDs"
                    emptyText="No other Partner IDs found."
                    onSearchChange={setSearch}
                    loading={optionsQuery.isPending}
                    error={
                      optionsQuery.isError
                        ? "Unable to load Partner IDs."
                        : undefined
                    }
                    onRetry={() => void optionsQuery.refetch()}
                    action={(close) => (
                      <Button
                        type="button"
                        variant="link"
                        className="shrink-0"
                        onClick={() => {
                          close()
                          setCreateOpen(true)
                        }}
                      >
                        <PlusIcon />
                        Create ID
                      </Button>
                    )}
                  />
                </Field>
              )}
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
                  variant="destructive"
                  pending={mutation.isPending}
                  disabled={partnerId.boardCount > 0 && !reassignTo}
                  onClick={() => void handleDelete()}
                >
                  {partnerId.boardCount > 0 ? "Delete & Reassign" : "Delete ID"}
                </LoadingButton>
              </DialogFooter>
            </div>
          </DialogContent>
        )}
      </Dialog>
      <PartnerIdFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
        onCreated={selectCreatedPartnerId}
      />
    </>
  )
}
