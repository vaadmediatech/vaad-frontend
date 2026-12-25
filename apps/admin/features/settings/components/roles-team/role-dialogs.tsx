"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@vaad/ui/components/drawer"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Plus, Trash2 } from "lucide-react"
import { useState } from "react"

import {
  useCreateRole,
  useDeleteRole,
  useUpdateRole,
} from "../../hooks/mutations/use-team-mutations"
import type {
  AdminRole,
  CreateRoleInput,
  RolePermission,
  RoleSection,
} from "../../types"
import { RoleForm } from "./role-form"

export function RoleDialog({
  sections,
  ceiling,
  onDone,
  controlledOpen,
  onControlledOpenChange,
}: {
  sections: RoleSection[]
  ceiling?: Set<string>
  onDone?: () => void
  controlledOpen?: boolean
  onControlledOpenChange?: (open: boolean) => void
}) {
  const [openState, setOpenState] = useState(false)
  const open = controlledOpen ?? openState
  const setOpen = onControlledOpenChange ?? setOpenState
  const create = useCreateRole()

  async function createRole(values: CreateRoleInput) {
    await create.mutateAsync(values)
    setOpen(false)
    onDone?.()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {controlledOpen === undefined && (
        <DialogTrigger
          render={
            <Button>
              <Plus className="size-4" /> Add role
            </Button>
          }
        />
      )}
      <DialogContent
        variant="form"
        size="scrollable"
        className="min-h-[min(750px,90dvh)] sm:max-w-202.5"
      >
        <DialogHeader>
          <DialogTitle>Add role</DialogTitle>
        </DialogHeader>
        <RoleForm
          sections={sections}
          ceiling={ceiling}
          submitLabel="Create role"
          pending={create.isPending}
          onCancel={() => setOpen(false)}
          onSubmit={createRole}
        />
      </DialogContent>
    </Dialog>
  )
}

export function EditRoleDrawer({
  role,
  sections,
  ceiling,
  open,
  readOnly = false,
  onOpenChange,
}: {
  role: AdminRole
  sections: RoleSection[]
  ceiling: Set<string>
  open: boolean
  readOnly?: boolean
  onOpenChange: (open: boolean) => void
}) {
  const update = useUpdateRole()
  const initialGrants: Record<string, RolePermission["permission"] | "NONE"> =
    Object.fromEntries(
      sections.map((section) => [
        section.key,
        role.permissions.find(
          (permission) => permission.section === section.key
        )?.permission ?? "NONE",
      ])
    )
  const lockedSections =
    role.permissions.length === 1 && role.permissions[0]
      ? new Set([role.permissions[0].section])
      : undefined

  async function saveRole(values: CreateRoleInput) {
    await update.mutateAsync({ id: role.id, ...values })
    onOpenChange(false)
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} swipeDirection="right">
      <DrawerContent className="w-full sm:w-[42rem] sm:max-w-[90vw]">
        <DrawerHeader className="mb-4 shrink-0">
          <DrawerTitle>
            {readOnly ? "View" : "Edit"} {role.name}
          </DrawerTitle>
        </DrawerHeader>
        <div className="flex min-h-0 flex-1 flex-col px-6 pb-6">
          <RoleForm
            key={role.id}
            idPrefix={`edit-role-${role.id}`}
            sections={sections}
            ceiling={ceiling}
            initialValues={{
              name: role.name,
              description: role.description ?? "",
            }}
            initialGrants={initialGrants}
            lockedSections={lockedSections}
            readOnly={readOnly}
            submitLabel="Save role"
            pending={update.isPending}
            onCancel={() => onOpenChange(false)}
            onSubmit={saveRole}
          />
        </div>
      </DrawerContent>
    </Drawer>
  )
}

export function DeleteRoleButton({ role }: { role: AdminRole }) {
  const [open, setOpen] = useState(false)
  const remove = useDeleteRole()
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            size="icon-sm"
            variant="destructive"
            aria-label={`Delete ${role.name} role`}
            title={
              (role.memberCount ?? 0) > 0
                ? "Remove all team members from this role before deleting"
                : "Delete role"
            }
            disabled={(role.memberCount ?? 0) > 0}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete {role.name}?</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          This role will be permanently removed.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <LoadingButton
            variant="destructive"
            pending={remove.isPending}
            onClick={async () => {
              await remove.mutateAsync(role.id)
              setOpen(false)
            }}
          >
            Delete role
          </LoadingButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}
