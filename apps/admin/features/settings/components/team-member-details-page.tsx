"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FormField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import {
  PencilIcon,
  RotateCcwIcon,
  Trash2Icon,
  UserRoundCheckIcon,
  UserRoundXIcon,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { adminRoutes } from "@/constants/navigation"

import {
  useActivateMember,
  useDeactivateMember,
  useDeleteMember,
  useResendInvitation,
  useUpdateMember,
} from "../hooks/mutations/use-team-mutations"
import {
  useDeactivationReasons,
  useRoles,
  useTeamMember,
} from "../hooks/queries/use-team-settings"
import { useSettingsAccess } from "../hooks/use-settings-access"
import { useAdminProfile } from "../profile/hooks/queries/use-admin-profile"
import { editMemberSchema } from "../schemas/team"
import { TeamMemberActivity } from "./team-member-details/activity-table"
import { TeamMemberInformation } from "./team-member-details/member-information"
import { TeamMemberProfile } from "./team-member-details/member-profile"

export function TeamMemberDetailsPage({ id }: { id: string }) {
  const router = useRouter()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deactivateOpen, setDeactivateOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const editForm = useForm({
    resolver: zodResolver(editMemberSchema),
    mode: "onChange",
    defaultValues: { firstName: "", lastName: "", roleId: "" },
  })
  const selectedRoleId = useWatch({
    control: editForm.control,
    name: "roleId",
  })

  const profileQuery = useAdminProfile()
  const access = useSettingsAccess()
  const memberQuery = useTeamMember(id, access.canView)
  const rolesQuery = useRoles(access.canManage)
  const reasonsQuery = useDeactivationReasons(
    access.canManage && memberQuery.data?.status === "ACTIVE" && deactivateOpen
  )
  const deactivate = useDeactivateMember()
  const activate = useActivateMember()
  const remove = useDeleteMember()
  const resend = useResendInvitation()
  const update = useUpdateMember()

  const member = memberQuery.data
  const isSelf =
    !!profileQuery.data?.adminId && profileQuery.data.adminId === member?.id
  const ownPermissions = profileQuery.data?.permissions ?? []
  const isSuperAdmin = profileQuery.data?.superAdmin ?? false

  function beginEdit() {
    if (!member) return
    editForm.reset({
      firstName: member.firstName,
      lastName: member.lastName,
      roleId: member.role.id,
    })
    setEditing(true)
  }

  const saveMember = editForm.handleSubmit(async (values) => {
    await update.mutateAsync({ id, ...values })
    setEditing(false)
  })

  const manageActions =
    member && access.canManage
      ? [
          ...(member.status === "PENDING"
            ? [
                {
                  id: "resend",
                  label: "Resend invitation",
                  icon: <RotateCcwIcon />,
                  disabled: resend.isPending,
                  onSelect: () => resend.mutate(id),
                },
              ]
            : [
                {
                  id: "edit",
                  label: "Edit details",
                  icon: <PencilIcon />,
                  onSelect: beginEdit,
                },
              ]),
          ...(member.status === "ACTIVE"
            ? [
                {
                  id: "deactivate",
                  label: "Deactivate account",
                  icon: <UserRoundXIcon />,
                  onSelect: () => setDeactivateOpen(true),
                },
              ]
            : []),
          ...(member.status === "DEACTIVATED"
            ? [
                {
                  id: "reactivate",
                  label: "Reactivate account",
                  icon: <UserRoundCheckIcon />,
                  onSelect: () => activate.mutate(id),
                },
              ]
            : []),
          ...(!isSelf
            ? [
                {
                  id: "delete",
                  label: "Delete account",
                  icon: <Trash2Icon />,
                  onSelect: () => setConfirmDelete(true),
                },
              ]
            : []),
        ]
      : []

  return (
    <main className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="Team member details"
        backHref={adminRoutes.rolesPermissions}
      />
      {profileQuery.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading team member details…"
        />
      ) : profileQuery.isError ? (
        <SectionError onRetry={() => void profileQuery.refetch()} />
      ) : !access.canView ? (
        <p className="text-sm text-muted-foreground">
          You do not have permission to view Settings.
        </p>
      ) : memberQuery.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading team member details…"
        />
      ) : memberQuery.isError || !member ? (
        <SectionError onRetry={() => void memberQuery.refetch()} />
      ) : (
        <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
          <TeamMemberProfile member={member} actions={manageActions} />
          <div className="flex min-w-0 flex-col gap-4">
            <TeamMemberInformation member={member} />
            <TeamMemberActivity id={id} enabled={access.canView} />
          </div>
        </div>
      )}

      {member && (
        <>
          <Dialog
            open={editing}
            onOpenChange={(open) => {
              if (!open) editForm.reset()
              setEditing(open)
            }}
          >
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>Edit details</DialogTitle>
              </DialogHeader>
              <form noValidate onSubmit={saveMember} className="space-y-4">
                <FormField
                  label="First name"
                  error={editForm.formState.errors.firstName?.message}
                >
                  {(id) => (
                    <Input
                      id={id}
                      maxLength={50}
                      {...editForm.register("firstName")}
                      aria-invalid={!!editForm.formState.errors.firstName}
                    />
                  )}
                </FormField>
                <FormField
                  label="Last name"
                  error={editForm.formState.errors.lastName?.message}
                >
                  {(id) => (
                    <Input
                      id={id}
                      maxLength={50}
                      {...editForm.register("lastName")}
                      aria-invalid={!!editForm.formState.errors.lastName}
                    />
                  )}
                </FormField>
                <FormField label="Email address">
                  {(id) => <Input id={id} value={member.email} readOnly />}
                </FormField>
                <FormField
                  label="Role assigned"
                  error={editForm.formState.errors.roleId?.message}
                >
                  {(id) => (
                    <Select
                      value={selectedRoleId}
                      disabled={isSelf}
                      onValueChange={(value) =>
                        editForm.setValue("roleId", value ?? "", {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                      }
                    >
                      <SelectTrigger id={id} className="w-full">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {(rolesQuery.data ?? [])
                          .filter(
                            (role) =>
                              (isSuperAdmin || role.name !== "Super Admin") &&
                              (isSuperAdmin ||
                                role.permissions.every((permission) =>
                                  ownPermissions.some(
                                    (own) =>
                                      own.section === permission.section &&
                                      (own.access === "MANAGE" ||
                                        own.access === permission.permission)
                                  )
                                ))
                          )
                          .map((role) => (
                            <SelectItem key={role.id} value={role.id}>
                              {role.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  )}
                </FormField>
                <div className="flex justify-end gap-2 border-t pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                  <LoadingButton
                    type="submit"
                    pending={update.isPending}
                    disabled={!editForm.formState.isValid}
                  >
                    Save
                  </LoadingButton>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {deactivateOpen &&
            (reasonsQuery.data ? (
              <ConfirmDialog
                open
                onOpenChange={setDeactivateOpen}
                title="Deactivate account?"
                icon={<UserRoundXIcon />}
                description={`${member.firstName} ${member.lastName} will lose access to their account. Their activity history will be retained, and an admin can reactivate the account later.`}
                confirmLabel="Deactivate account"
                reason={{
                  label: "Reason for deactivation",
                  options: reasonsQuery.data
                    .filter(
                      (item) => !item.needsNote && item.value !== "CUSTOM"
                    )
                    .map(({ value, label }) => ({ value, label })),
                  customReasonValue: "CUSTOM",
                }}
                onConfirm={async ({ reasonValue, note }) => {
                  if (!reasonValue) throw new Error("A reason is required.")
                  await deactivate.mutateAsync({
                    id,
                    reason: reasonValue,
                    note,
                  })
                }}
              />
            ) : (
              <Dialog open onOpenChange={setDeactivateOpen}>
                <DialogContent>
                  <DialogTitle>Deactivate account?</DialogTitle>
                  {reasonsQuery.isError ? (
                    <SectionError onRetry={() => void reasonsQuery.refetch()} />
                  ) : (
                    <Loading
                      variant="spinner"
                      label="Loading deactivation reasons…"
                    />
                  )}
                </DialogContent>
              </Dialog>
            ))}

          <ConfirmDialog
            open={confirmDelete}
            onOpenChange={setConfirmDelete}
            title="Delete team member?"
            icon={<Trash2Icon />}
            description={`Permanently remove ${member.firstName} ${member.lastName} from the team? Their activity history will remain available.`}
            confirmLabel="Delete member"
            onConfirm={async () => {
              await remove.mutateAsync(id)
              router.push(adminRoutes.rolesPermissions)
            }}
          />
        </>
      )}
    </main>
  )
}
