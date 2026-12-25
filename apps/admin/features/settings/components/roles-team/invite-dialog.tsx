"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { useInviteMember } from "../../hooks/mutations/use-team-mutations"
import { inviteSchema } from "../../schemas/team"
import type { AdminRole } from "../../types"
import { RoleDialog } from "./role-dialogs"

export function InviteDialog({
  roles,
  canSuper,
  onDone,
  sections,
  ceiling,
}: {
  roles: AdminRole[]
  canSuper: boolean
  onDone?: () => void
  sections: { key: string; name: string }[]
  ceiling?: Set<string>
}) {
  const [open, setOpen] = useState(false)
  const [roleDialogOpen, setRoleDialogOpen] = useState(false)
  const invite = useInviteMember()
  const form = useForm<{
    firstName: string
    lastName: string
    email: string
    roleId: string
  }>({ resolver: zodResolver(inviteSchema) })
  const selectedRoleId = useWatch({ control: form.control, name: "roleId" })
  const save = form.handleSubmit(async (values) => {
    await invite.mutateAsync(values)
    setOpen(false)
    form.reset()
    onDone?.()
  })
  const availableRoles = roles
    .filter(
      (role) =>
        (canSuper || role.name !== "Super Admin") &&
        (canSuper ||
          role.permissions.every((permission) =>
            ceiling?.has(`${permission.section}:${permission.permission}`)
          ))
    )
    .map((role) => ({ value: role.id, label: role.name }))

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button>
              <Plus className="size-4" /> Invite team member
            </Button>
          }
        />
        <DialogContent variant="form">
          <DialogHeader>
            <div className="border-b pb-5">
              <DialogTitle>Invite Team Member</DialogTitle>
            </div>
          </DialogHeader>
          <form onSubmit={save}>
            <FieldGroup>
              <Field data-invalid={!!form.formState.errors.firstName}>
                <FieldLabel htmlFor="invite-first-name">First name</FieldLabel>
                <Input
                  id="invite-first-name"
                  aria-invalid={!!form.formState.errors.firstName}
                  {...form.register("firstName")}
                />
                <FieldError errors={[form.formState.errors.firstName]} />
              </Field>
              <Field data-invalid={!!form.formState.errors.lastName}>
                <FieldLabel htmlFor="invite-last-name">Last name</FieldLabel>
                <Input
                  id="invite-last-name"
                  aria-invalid={!!form.formState.errors.lastName}
                  {...form.register("lastName")}
                />
                <FieldError errors={[form.formState.errors.lastName]} />
              </Field>
              <Field data-invalid={!!form.formState.errors.email}>
                <FieldLabel htmlFor="invite-email">Email address</FieldLabel>
                <Input
                  id="invite-email"
                  type="email"
                  aria-invalid={!!form.formState.errors.email}
                  {...form.register("email")}
                />
                <FieldDescription>
                  The invitation will be sent to this email address.
                </FieldDescription>
                <FieldError errors={[form.formState.errors.email]} />
              </Field>
              <Field data-invalid={!!form.formState.errors.roleId}>
                <FieldLabel htmlFor="invite-role">Assign role</FieldLabel>
                <SearchableSelect
                  id="invite-role"
                  options={availableRoles}
                  value={selectedRoleId ?? ""}
                  onChange={(value) =>
                    form.setValue("roleId", value, {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                  placeholder="Select role"
                  searchPlaceholder="Search role"
                  action={(close) => (
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => {
                        close()
                        setOpen(false)
                        setRoleDialogOpen(true)
                      }}
                    >
                      <Plus className="size-3" /> Add role
                    </Button>
                  )}
                />
                <FieldError errors={[form.formState.errors.roleId]} />
              </Field>
            </FieldGroup>
            <div className="mt-6 flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline-primary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <LoadingButton type="submit" pending={invite.isPending}>
                Add &amp; Send Invitation
              </LoadingButton>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      <RoleDialog
        sections={sections}
        ceiling={ceiling}
        onDone={onDone}
        controlledOpen={roleDialogOpen}
        onControlledOpenChange={setRoleDialogOpen}
      />
    </>
  )
}
