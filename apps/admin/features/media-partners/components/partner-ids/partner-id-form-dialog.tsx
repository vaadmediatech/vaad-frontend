"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { useId, useState } from "react"
import { Controller, useForm } from "react-hook-form"

import {
  useCreatePartnerId,
  useUpdatePartnerId,
} from "../../hooks/mutations/use-partner-id-actions"
import { usePartnerAssignmentOptions } from "../../hooks/queries/use-partner-ids"
import {
  type CreatePartnerIdInput,
  createPartnerIdSchema,
  type UpdatePartnerIdInput,
} from "../../schemas/partner-id"
import type { PartnerId } from "../../types"

type PartnerIdFormValues = CreatePartnerIdInput

type PartnerIdFormDialogBaseProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export type PartnerIdFormDialogProps = PartnerIdFormDialogBaseProps &
  (
    | {
        mode: "create"
        partnerId?: never
        onCreated?: (partnerId: PartnerId) => void
      }
    | { mode: "edit"; partnerId: PartnerId; onCreated?: never }
  )

/** Shared create and edit form for a media partner ID. */
export function PartnerIdFormDialog({
  open,
  onOpenChange,
  mode,
  partnerId,
  onCreated,
}: PartnerIdFormDialogProps) {
  const id = useId()
  const partners = usePartnerAssignmentOptions(open && mode === "create")
  const createMutation = useCreatePartnerId()
  const updateMutation = useUpdatePartnerId(partnerId?._id ?? "")
  const mutationPending = createMutation.isPending || updateMutation.isPending
  const [selectedPartner, setSelectedPartner] = useState<{
    value: string
    label: string
  }>()
  const form = useForm<PartnerIdFormValues>({
    resolver: zodResolver(createPartnerIdSchema),
    mode: "onChange",
    values: {
      code: mode === "edit" ? (partnerId?.code ?? "") : "",
      mediaPartnerId: "",
    },
  })
  async function handleSubmit(values: PartnerIdFormValues) {
    try {
      if (mode === "create") {
        const saved = await createMutation.mutateAsync({
          code: values.code,
          ...(values.mediaPartnerId
            ? { mediaPartnerId: values.mediaPartnerId }
            : {}),
        } satisfies CreatePartnerIdInput)
        onCreated?.(saved)
      } else {
        await updateMutation.mutateAsync({
          code: values.code,
        } satisfies UpdatePartnerIdInput)
      }
      handleOpenChange(false)
    } catch {
      // Mutation hooks report request failures; keep the form open for retry.
    }
  }

  function handleOpenChange(next: boolean) {
    if (mutationPending) return
    if (!next) {
      form.reset({
        code: mode === "edit" ? (partnerId?.code ?? "") : "",
        mediaPartnerId: "",
      })
      setSelectedPartner(undefined)
    }
    onOpenChange(next)
  }

  const partnerOptions = (partners.data ?? []).map((partner) => ({
    value: partner._id,
    label: `${partner.businessName} · ${partner.email}`,
  }))

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        handleOpenChange(next)
      }}
    >
      {open && (
        <DialogContent variant="form" showCloseButton={!mutationPending}>
          <div className="border-b border-border pr-8 pb-3">
            <DialogTitle>
              {mode === "create"
                ? "Create Media Partner ID"
                : "Edit Media Partner ID"}
            </DialogTitle>
          </div>
          <form
            noValidate
            className="flex flex-col gap-4"
            onSubmit={form.handleSubmit(handleSubmit)}
          >
            <Field data-invalid={!!form.formState.errors.code}>
              <FieldLabel htmlFor={`${id}-code`}>ID</FieldLabel>
              <Input
                id={`${id}-code`}
                placeholder="Enter ID"
                autoComplete="off"
                {...form.register("code")}
              />
              <FieldError>{form.formState.errors.code?.message}</FieldError>
            </Field>
            {mode === "create" && (
              <Controller
                control={form.control}
                name="mediaPartnerId"
                render={({ field }) => (
                  <Field>
                    <FieldLabel htmlFor={`${id}-partner`}>
                      Assign to existing media partner{" "}
                      <span className="text-muted-foreground">(optional)</span>
                    </FieldLabel>
                    <SearchableSelect
                      id={`${id}-partner`}
                      options={partnerOptions}
                      value={field.value ?? ""}
                      onChange={(value) => {
                        field.onChange(value)
                        setSelectedPartner(
                          partnerOptions.find(
                            (option) => option.value === value
                          )
                        )
                      }}
                      selectedOption={selectedPartner}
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
                    <p className="text-xs text-muted-foreground">
                      You can assign a media partner to this ID later.
                    </p>
                  </Field>
                )}
              />
            )}
            <DialogFooter className="mt-2">
              <Button
                type="button"
                variant="outline"
                disabled={mutationPending}
                onClick={() => handleOpenChange(false)}
              >
                Cancel
              </Button>
              <LoadingButton
                type="submit"
                pending={mutationPending}
                disabled={mode === "create" && !form.formState.isValid}
              >
                {mode === "create" ? "Create ID" : "Save changes"}
              </LoadingButton>
            </DialogFooter>
          </form>
        </DialogContent>
      )}
    </Dialog>
  )
}
