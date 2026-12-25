"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { ScrollIndicator } from "@vaad/ui/components/scroll-indicator"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { roleSchema } from "../../schemas/team"
import type { CreateRoleInput, RolePermission, RoleSection } from "../../types"
import {
  type PermissionChoice,
  RolePermissionFields,
} from "./role-permission-fields"

export type RoleFormValues = Pick<CreateRoleInput, "name" | "description">

export type RoleFormProps = {
  sections: RoleSection[]
  ceiling?: Set<string>
  initialValues?: RoleFormValues
  initialGrants?: Record<string, PermissionChoice>
  lockedSections?: Set<string>
  readOnly?: boolean
  idPrefix?: string
  submitLabel: string
  pending: boolean
  onCancel: () => void
  onSubmit: (values: CreateRoleInput) => Promise<void>
}

/** Shared role fields and permission editor used by add and edit surfaces. */
export function RoleForm({
  sections,
  ceiling,
  initialValues = { name: "", description: "" },
  initialGrants,
  lockedSections,
  readOnly = false,
  idPrefix = "new-role",
  submitLabel,
  pending,
  onCancel,
  onSubmit,
}: RoleFormProps) {
  const [grants, setGrants] = useState<Record<string, PermissionChoice>>(
    () => ({ ...initialGrants })
  )
  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleSchema.omit({ permissions: true })),
    defaultValues: initialValues,
  })

  const save = form.handleSubmit(async (values) => {
    const permissions = Object.entries(grants)
      .filter(([, permission]) => permission !== "NONE")
      .map(([section, permission]) => ({
        section,
        permission: permission as RolePermission["permission"],
      }))

    if (!permissions.length) {
      form.setError("root", {
        message: "Grant at least one permission.",
      })
      return
    }

    await onSubmit({ ...values, permissions })
  })

  return (
    <form
      onSubmit={readOnly ? (event) => event.preventDefault() : save}
      className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto]"
    >
      <ScrollIndicator
        label="Role details and permissions"
        className="h-full min-h-0"
      >
        <div className="space-y-4 p-1">
          <Field data-invalid={!!form.formState.errors.name}>
            <FieldLabel htmlFor={`${idPrefix}-name`}>Role name</FieldLabel>
            <Input
              id={`${idPrefix}-name`}
              {...form.register("name")}
              placeholder="e.g. Operations Manager"
              aria-invalid={!!form.formState.errors.name}
              readOnly={readOnly}
            />
            <FieldError errors={[form.formState.errors.name]} />
          </Field>
          <Field data-invalid={!!form.formState.errors.description}>
            <FieldLabel htmlFor={`${idPrefix}-description`}>
              Description
            </FieldLabel>
            <Input
              id={`${idPrefix}-description`}
              {...form.register("description")}
              placeholder="Describe this role"
              aria-invalid={!!form.formState.errors.description}
              readOnly={readOnly}
            />
            <FieldError errors={[form.formState.errors.description]} />
          </Field>
          <RolePermissionFields
            sections={sections}
            ceiling={ceiling}
            grants={grants}
            lockedSections={lockedSections}
            disabled={readOnly}
            idPrefix={idPrefix}
            onChange={(section, permission) => {
              form.clearErrors("root")
              setGrants((current) => ({ ...current, [section]: permission }))
            }}
          />
          <FieldError>{form.formState.errors.root?.message}</FieldError>
        </div>
      </ScrollIndicator>
      <div className="flex justify-end gap-2 border-t pt-4">
        {readOnly ? (
          <Button type="button" onClick={onCancel}>
            Close
          </Button>
        ) : (
          <>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <LoadingButton type="submit" pending={pending}>
              {submitLabel}
            </LoadingButton>
          </>
        )}
      </div>
    </form>
  )
}
