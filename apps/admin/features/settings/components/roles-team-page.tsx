"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "@vaad/auth/client"
import { Button } from "@vaad/ui/components/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@vaad/ui/components/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@vaad/ui/components/table"
import { Plus, ShieldCheck, Users } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import { useMemo, useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import {
  useCreateRole,
  useDeleteRole,
  useInviteMember,
  useUpdateRole,
} from "../hooks/mutations/use-team-mutations"
import {
  useRoles,
  useRoleSections,
  useTeam,
  useTeamStats,
} from "../hooks/queries/use-team-settings"
import { inviteSchema, roleSchema } from "../schemas/team"
import type { AdminRole, RolePermission } from "../types"

const inputClass =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm"
function RoleDialog({
  sections,
  ceiling,
  onDone,
  controlledOpen,
  onControlledOpenChange,
}: {
  sections: { key: string; name: string }[]
  ceiling?: Set<string>
  onDone: () => void
  controlledOpen?: boolean
  onControlledOpenChange?: (open: boolean) => void
}) {
  const [openState, setOpenState] = useState(false)
  const open = controlledOpen ?? openState
  const setOpen = onControlledOpenChange ?? setOpenState
  const [grants, setGrants] = useState<
    Record<string, "VIEW" | "MANAGE" | "NONE">
  >({})
  const create = useCreateRole()
  const form = useForm<{ name: string; description?: string }>({
    resolver: zodResolver(roleSchema.omit({ permissions: true })),
  })
  const save = form.handleSubmit(async (v) => {
    const permissions: RolePermission[] = Object.entries(grants)
      .filter(([, p]) => p !== "NONE")
      .map(([section, permission]) => ({
        section,
        permission: permission as "VIEW" | "MANAGE",
      }))
    if (!permissions.length) {
      form.setError("root", { message: "Grant at least one permission." })
      return
    }
    await create.mutateAsync({ ...v, permissions })
    setOpen(false)
    setGrants({})
    onDone()
  })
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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add role</DialogTitle>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4">
          <label className="grid gap-1 text-sm">
            Role name
            <Input
              {...form.register("name")}
              placeholder="e.g. Operations Manager"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Description
            <Input
              {...form.register("description")}
              placeholder="Describe this role"
            />
          </label>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">Permission</th>
                  <th className="p-3">Access</th>
                </tr>
              </thead>
              <tbody>
                {sections.map((s) => (
                  <tr key={s.key} className="border-b last:border-0">
                    <td className="p-3">{s.name}</td>
                    <td className="p-2">
                      <select
                        className={inputClass}
                        value={grants[s.key] ?? "NONE"}
                        onChange={(e) =>
                          setGrants((g) => ({
                            ...g,
                            [s.key]: e.target.value as
                              "VIEW" | "MANAGE" | "NONE",
                          }))
                        }
                      >
                        {["NONE", "VIEW", "MANAGE"]
                          .filter(
                            (p) =>
                              p === "NONE" ||
                              !ceiling ||
                              ceiling.has(`${s.key}:${p}`) ||
                              ceiling.has(`${s.key}:MANAGE`)
                          )
                          .map((p) => (
                            <option key={p} value={p}>
                              {p === "NONE"
                                ? "No access"
                                : p === "VIEW"
                                  ? "View"
                                  : "Full"}
                            </option>
                          ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {form.formState.errors.root && (
            <p className="text-sm text-destructive">
              {form.formState.errors.root.message}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <LoadingButton type="submit" pending={create.isPending}>
              Create role
            </LoadingButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
function EditRoleDialog({
  role,
  sections,
  ceiling,
}: {
  role: AdminRole
  sections: { key: string; name: string }[]
  ceiling: Set<string>
}) {
  const [open, setOpen] = useState(false)
  const [grants, setGrants] = useState<
    Record<string, "VIEW" | "MANAGE" | "NONE">
  >(() =>
    Object.fromEntries(
      sections.map((section) => [
        section.key,
        role.permissions.find(
          (permission) => permission.section === section.key
        )?.permission ?? "NONE",
      ])
    )
  )
  const update = useUpdateRole()
  const form = useForm<{ name: string; description?: string }>({
    resolver: zodResolver(roleSchema.omit({ permissions: true })),
    defaultValues: { name: role.name, description: role.description ?? "" },
  })
  const save = form.handleSubmit(async (values) => {
    const permissions: RolePermission[] = Object.entries(grants)
      .filter(([, permission]) => permission !== "NONE")
      .map(([section, permission]) => ({
        section,
        permission: permission as "VIEW" | "MANAGE",
      }))
    if (!permissions.length) {
      form.setError("root", { message: "Keep at least one permission." })
      return
    }
    await update.mutateAsync({ id: role.id, ...values, permissions })
    setOpen(false)
  })
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm" variant="outline">
            Edit
          </Button>
        }
      />
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit {role.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4">
          <label className="grid gap-1 text-sm">
            Role name
            <Input {...form.register("name")} />
          </label>
          <label className="grid gap-1 text-sm">
            Description
            <Input {...form.register("description")} />
          </label>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">Permission</th>
                  <th className="p-3">Access</th>
                </tr>
              </thead>
              <tbody>
                {sections.map((section) => (
                  <tr key={section.key} className="border-b last:border-0">
                    <td className="p-3">{section.name}</td>
                    <td className="p-2">
                      <select
                        className={inputClass}
                        value={grants[section.key] ?? "NONE"}
                        onChange={(event) =>
                          setGrants((current) => ({
                            ...current,
                            [section.key]: event.target.value as
                              "VIEW" | "MANAGE" | "NONE",
                          }))
                        }
                      >
                        <option
                          value="NONE"
                          disabled={
                            role.permissions.length === 1 &&
                            role.permissions[0]?.section === section.key
                          }
                        >
                          No access
                        </option>
                        <option
                          value="VIEW"
                          disabled={!ceiling.has(`${section.key}:VIEW`)}
                        >
                          View
                        </option>
                        <option
                          value="MANAGE"
                          disabled={!ceiling.has(`${section.key}:MANAGE`)}
                        >
                          Full
                        </option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {form.formState.errors.root && (
            <p className="text-sm text-destructive">
              {form.formState.errors.root.message}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <LoadingButton type="submit" pending={update.isPending}>
              Save role
            </LoadingButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
function DeleteRoleButton({ role }: { role: AdminRole }) {
  const [open, setOpen] = useState(false)
  const remove = useDeleteRole()
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            size="sm"
            variant="destructive"
            disabled={(role.memberCount ?? 0) > 0}
          >
            Delete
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
function InviteDialog({
  roles,
  canSuper,
  onDone,
  sections,
  ceiling,
}: {
  roles: AdminRole[]
  canSuper: boolean
  onDone: () => void
  sections: { key: string; name: string }[]
  ceiling?: Set<string>
}) {
  const [open, setOpen] = useState(false),
    [roleDialogOpen, setRoleDialogOpen] = useState(false)
  const invite = useInviteMember()
  const form = useForm<{
    firstName: string
    lastName: string
    email: string
    roleId: string
  }>({ resolver: zodResolver(inviteSchema) })
  const selectedRoleId = useWatch({ control: form.control, name: "roleId" })
  const save = form.handleSubmit(async (v) => {
    await invite.mutateAsync(v)
    setOpen(false)
    form.reset()
    onDone()
  })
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
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Invite team member</DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1 text-sm">
                First name
                <Input {...form.register("firstName")} />
              </label>
              <label className="grid gap-1 text-sm">
                Last name
                <Input {...form.register("lastName")} />
              </label>
            </div>
            <label className="grid gap-1 text-sm">
              Email
              <Input type="email" {...form.register("email")} />
            </label>
            <label className="grid gap-1 text-sm">
              Role
              <SearchableSelect
                options={roles
                  .filter(
                    (role) =>
                      (canSuper || role.name !== "Super Admin") &&
                      (canSuper ||
                        role.permissions.every(
                          (permission) =>
                            ceiling?.has(
                              `${permission.section}:${permission.permission}`
                            ) ?? false
                        ))
                  )
                  .map((role) => ({ value: role.id, label: role.name }))}
                value={selectedRoleId ?? ""}
                onChange={(value) =>
                  form.setValue("roleId", value, {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
                placeholder="Select a role"
                searchPlaceholder="Search roles"
                action={(close) => (
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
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
            </label>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <LoadingButton type="submit" pending={invite.isPending}>
                Send invite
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
export function RolesTeamPage() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("ALL")
  const [page, setPage] = useState(1)
  const { data: session } = useSession()
  const rolesQ = useRoles(),
    sectionsQ = useRoleSections(),
    statsQ = useTeamStats(),
    teamQ = useTeam({
      page,
      limit: 10,
      search: search || undefined,
      status: status === "ALL" ? undefined : status,
    })
  const roles = rolesQ.data ?? []
  const sections = sectionsQ.data ?? []
  const stats = statsQ.data
  const selfQ = useTeam(
    { page: 1, limit: 1, search: session?.user?.email ?? "" },
    !!session?.user?.email
  )
  const self = selfQ.data?.foundItems[0]
  const selfRole = roles.find((role) => role.id === self?.role.id)
  const update = useUpdateRole()
  const canManage =
    selfRole?.permissions.some(
      (permission) =>
        permission.section === "SETTINGS" && permission.permission === "MANAGE"
    ) ?? false
  const canView =
    canManage ||
    (selfRole?.permissions.some(
      (permission) =>
        permission.section === "SETTINGS" && permission.permission === "VIEW"
    ) ??
      false)
  const superAdmin = selfRole?.isSystem === true
  const ceiling = useMemo(
    () =>
      new Set(
        (selfRole?.permissions ?? []).flatMap((p) =>
          p.permission === "MANAGE"
            ? [`${p.section}:VIEW`, `${p.section}:MANAGE`]
            : [`${p.section}:VIEW`]
        )
      ),
    [selfRole]
  )
  const toggle = async (
    role: AdminRole,
    section: string,
    grant: "VIEW" | "MANAGE"
  ) => {
    const current = role.permissions.filter((p) => p.section !== section)
    const existing = role.permissions.find((p) => p.section === section)
    const next =
      existing?.permission === grant
        ? current
        : [...current, { section, permission: grant }]
    await update.mutateAsync({
      id: role.id,
      name: role.name,
      description: role.description ?? undefined,
      permissions: next,
    })
  }
  const error = [rolesQ.error, sectionsQ.error, statsQ.error, teamQ.error].find(
    Boolean
  )
  if (!error && !rolesQ.isLoading && !selfQ.isLoading && !canView)
    return (
      <main className="p-8">
        <h1 className="text-2xl font-semibold">Roles &amp; Permissions</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You do not have permission to view Settings.
        </p>
      </main>
    )
  return (
    <main className="space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold">Roles &amp; Permissions</h1>
          <p className="text-sm text-muted-foreground">
            Manage team access and permission levels.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {canManage && (
            <InviteDialog
              roles={roles}
              canSuper={superAdmin}
              sections={sections}
              ceiling={ceiling}
              onDone={() => {}}
            />
          )}
          {canManage && (
            <RoleDialog
              sections={sections}
              ceiling={ceiling}
              onDone={() => {}}
            />
          )}
        </div>
      </header>
      {error && (
        <Card>
          <CardContent>
            <p className="py-4 text-sm text-destructive">
              Unable to load Settings data. Please refresh and try again.
            </p>
          </CardContent>
        </Card>
      )}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Team members", value: stats?.totalMembers, Icon: Users },
          {
            label: "Active members",
            value: stats?.activeMembers,
            Icon: ShieldCheck,
          },
          {
            label: "Pending invitations",
            value: stats?.pendingInvites,
            Icon: Users,
          },
        ].map(({ label, value, Icon }) => (
          <Card key={label}>
            <CardContent>
              <div className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  <p className="mt-1 text-2xl font-semibold">
                    {statsQ.isLoading ? "—" : value}
                  </p>
                </div>
                <Icon className="size-5 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Team members</CardTitle>
          <div className="flex gap-2">
            <div>
              <Input
                placeholder="Search team"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
              />
            </div>
            <select
              className={inputClass}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value)
                setPage(1)
              }}
            >
              <option value="ALL">All status</option>
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="DEACTIVATED">Deactivated</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {teamQ.isLoading ? (
            <p className="py-10 text-center text-muted-foreground">
              Loading team members…
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date added</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(teamQ.data?.foundItems ?? []).map((m) => (
                  <TableRow key={m.id}>
                    <TableCell>
                      <Link
                        className="font-medium text-primary hover:underline"
                        href={
                          `/settings/team-members/${encodeURIComponent(m.id)}` as Route
                        }
                      >
                        {m.firstName} {m.lastName}
                      </Link>
                    </TableCell>
                    <TableCell>{m.email}</TableCell>
                    <TableCell>{m.role?.name}</TableCell>
                    <TableCell>{m.status}</TableCell>
                    <TableCell>
                      {m.dateAdded
                        ? new Date(m.dateAdded).toLocaleDateString()
                        : "—"}
                    </TableCell>
                  </TableRow>
                ))}
                {!teamQ.data?.foundItems.length && (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <div className="py-10 text-center text-muted-foreground">
                        No team members found.
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
          <div className="mt-4 flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <span className="px-2 py-1 text-sm">
              Page {page} of {teamQ.data?.totalPages ?? 1}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= (teamQ.data?.totalPages ?? 1)}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Roles &amp; permissions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Choose the access level each role has for each area.
          </p>
        </CardHeader>
        <CardContent>
          {rolesQ.isLoading || sectionsQ.isLoading ? (
            <p className="py-8 text-center text-muted-foreground">
              Loading roles…
            </p>
          ) : roles.filter((r) => !r.isSystem).length === 0 ? (
            <div className="py-10 text-center">
              <h3 className="font-semibold">No roles added yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Create a role to give your team the right level of access.
              </p>
              {canManage && (
                <div className="mt-4">
                  <RoleDialog
                    sections={sections}
                    ceiling={ceiling}
                    onDone={() => {}}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="p-3 text-left">Role</th>
                    {sections.map((s) => (
                      <th className="p-3 text-center" key={s.key}>
                        {s.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {roles.map((role) => (
                    <tr key={role.id} className="border-b">
                      <td className="p-3">
                        <div className="font-medium">
                          {role.name}
                          {role.isSystem && (
                            <span className="ml-2 text-xs text-muted-foreground">
                              Built in
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {role.description}
                        </div>
                        {canManage && (
                          <div className="mt-2 flex gap-2">
                            <EditRoleDialog
                              role={role}
                              sections={sections}
                              ceiling={ceiling ?? new Set<string>()}
                            />
                            <DeleteRoleButton role={role} />
                          </div>
                        )}
                      </td>
                      {sections.map((s) => {
                        const p =
                          role.permissions.find((x) => x.section === s.key)
                            ?.permission ?? "NONE"
                        return (
                          <td className="p-2 text-center" key={s.key}>
                            {role.isSystem ? (
                              <span>
                                {p === "MANAGE"
                                  ? "Full"
                                  : p === "VIEW"
                                    ? "View"
                                    : "No access"}
                              </span>
                            ) : (
                              <select
                                className="rounded-md border bg-background p-2"
                                value={p}
                                disabled={!canManage || update.isPending}
                                onChange={(e) => {
                                  const val = e.target.value
                                  if (val === "NONE") {
                                    if (role.permissions.length > 1)
                                      void update.mutateAsync({
                                        id: role.id,
                                        name: role.name,
                                        description:
                                          role.description ?? undefined,
                                        permissions: role.permissions.filter(
                                          (x) => x.section !== s.key
                                        ),
                                      })
                                  } else
                                    void toggle(
                                      role,
                                      s.key,
                                      val as "VIEW" | "MANAGE"
                                    )
                                }}
                              >
                                <option value="NONE">No access</option>
                                <option
                                  value="VIEW"
                                  disabled={!ceiling?.has(`${s.key}:VIEW`)}
                                >
                                  View
                                </option>
                                <option
                                  value="MANAGE"
                                  disabled={!ceiling?.has(`${s.key}:MANAGE`)}
                                >
                                  Full
                                </option>
                              </select>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
