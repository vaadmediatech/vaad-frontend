"use client"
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
import {
  ArrowLeft,
  MoreHorizontal,
  RotateCcw,
  Shield,
  Trash2,
  UserRoundCheck,
  UserRoundX,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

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
  useTeam,
  useTeamActivity,
  useTeamMember,
} from "../hooks/queries/use-team-settings"

export function TeamMemberDetailsPage({ id }: { id: string }) {
  const [page, setPage] = useState(1),
    [reason, setReason] = useState(""),
    [note, setNote] = useState(""),
    [confirmDelete, setConfirmDelete] = useState(false),
    [manageOpen, setManageOpen] = useState(false),
    [deactivateOpen, setDeactivateOpen] = useState(false),
    [editing, setEditing] = useState(false),
    [firstName, setFirstName] = useState(""),
    [lastName, setLastName] = useState(""),
    [roleId, setRoleId] = useState("")
  const router = useRouter()
  const { data: session } = useSession()
  const selfQ = useTeam(
    { page: 1, limit: 1, search: session?.user?.email ?? "" },
    !!session?.user?.email
  )
  const memberQ = useTeamMember(id),
    activityQ = useTeamActivity(id, page),
    rolesQ = useRoles(),
    reasonsQ = useDeactivationReasons(memberQ.data?.status === "ACTIVE")
  const deactivate = useDeactivateMember(),
    activate = useActivateMember(),
    remove = useDeleteMember(),
    resend = useResendInvitation(),
    update = useUpdateMember()
  const m = memberQ.data
  const isSelf =
    !!session?.user?.email &&
    session.user.email.toLowerCase() === m?.email.toLowerCase()
  const currentRole = rolesQ.data?.find(
    (role) => role.id === selfQ.data?.foundItems[0]?.role.id
  )
  const canManage =
    currentRole?.permissions.some(
      (permission) =>
        permission.section === "SETTINGS" && permission.permission === "MANAGE"
    ) ?? false
  const canView =
    canManage ||
    (currentRole?.permissions.some(
      (permission) =>
        permission.section === "SETTINGS" && permission.permission === "VIEW"
    ) ??
      false)
  const isSuperAdmin = currentRole?.isSystem === true
  if (memberQ.isLoading)
    return (
      <main className="p-6">
        <p className="text-muted-foreground">Loading team member…</p>
      </main>
    )
  if (memberQ.isError || !m)
    return (
      <main className="space-y-4 p-6">
        <Link
          href="/settings/roles-permissions"
          className="text-sm text-primary"
        >
          ← Back to roles &amp; permissions
        </Link>
        <p className="text-destructive">Unable to load this team member.</p>
      </main>
    )
  if (!selfQ.isLoading && !rolesQ.isLoading && !canView)
    return (
      <main className="p-8">
        <p className="text-sm text-muted-foreground">
          You do not have permission to view Settings.
        </p>
      </main>
    )
  const beginEdit = () => {
    setFirstName(m.firstName)
    setLastName(m.lastName)
    setRoleId(m.role.id)
    setEditing(true)
  }
  const save = async () => {
    await update.mutateAsync({ id, firstName, lastName, roleId })
    setEditing(false)
  }
  const needsNote = reasonsQ.data?.find((r) => r.value === reason)?.needsNote
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
      <Link
        href="/settings/roles-permissions"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Roles &amp; permissions
      </Link>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Team member details</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and manage access for this team member.
          </p>
        </div>
        <div className="flex gap-2">
          {canManage && m.status === "PENDING" && (
            <LoadingButton
              variant="outline"
              pending={resend.isPending}
              onClick={() => resend.mutate(id)}
            >
              <RotateCcw className="size-4" /> Resend invite
            </LoadingButton>
          )}
          {canManage && (
            <Dialog open={manageOpen} onOpenChange={setManageOpen}>
              <DialogTrigger
                render={
                  <Button variant="outline">
                    <MoreHorizontal className="size-4" /> Manage
                  </Button>
                }
              />
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Manage team member</DialogTitle>
                </DialogHeader>
                <div className="grid gap-2">
                  {m.status !== "PENDING" && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setManageOpen(false)
                        beginEdit()
                      }}
                    >
                      Edit details
                    </Button>
                  )}
                  {m.status === "ACTIVE" && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setManageOpen(false)
                        setDeactivateOpen(true)
                      }}
                    >
                      <UserRoundX className="size-4" /> Deactivate
                    </Button>
                  )}
                  {m.status === "DEACTIVATED" && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setManageOpen(false)
                        activate.mutate(id)
                      }}
                    >
                      <UserRoundCheck className="size-4" /> Reactivate
                    </Button>
                  )}
                  {m.status !== "PENDING" && !isSelf && (
                    <Button
                      variant="destructive"
                      onClick={() => {
                        setManageOpen(false)
                        setConfirmDelete(true)
                      }}
                    >
                      <Trash2 className="size-4" /> Delete member
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </header>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <Card>
          <CardHeader>
            <CardTitle>Personal information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-lg font-semibold">
                  {m.firstName} {m.lastName}
                </p>
                <p className="text-sm text-muted-foreground">{m.email}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Role</p>
                  <p className="mt-1 inline-flex items-center gap-1">
                    <Shield className="size-4 text-primary" />
                    {m.role.name}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <p className="mt-1">{m.status}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date added</p>
                  <p className="mt-1">
                    {m.dateAdded
                      ? new Date(m.dateAdded).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last active</p>
                  <p className="mt-1">
                    {m.lastActive
                      ? new Date(m.lastActive).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
              </div>
              {m.deactivation && (
                <p className="rounded-lg bg-muted p-3 text-sm">
                  Deactivation reason: {m.deactivation.reason}
                  {m.deactivation.note ? ` — ${m.deactivation.note}` : ""}
                </p>
              )}
              {editing && (
                <div className="space-y-3 border-t pt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      maxLength={50}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      aria-label="First name"
                    />
                    <Input
                      maxLength={50}
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      aria-label="Last name"
                    />
                  </div>
                  <select
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm"
                    value={roleId}
                    disabled={isSelf}
                    onChange={(e) => setRoleId(e.target.value)}
                  >
                    {(rolesQ.data ?? [])
                      .filter(
                        (role) =>
                          (isSuperAdmin || role.name !== "Super Admin") &&
                          (isSuperAdmin ||
                            role.permissions.every((permission) =>
                              currentRole?.permissions.some(
                                (own) =>
                                  own.section === permission.section &&
                                  (own.permission === "MANAGE" ||
                                    own.permission === permission.permission)
                              )
                            ))
                      )
                      .map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                  </select>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setEditing(false)}>
                      Cancel
                    </Button>
                    <LoadingButton pending={update.isPending} onClick={save}>
                      Save changes
                    </LoadingButton>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {activityQ.isLoading ? (
              <p className="py-4 text-muted-foreground">Loading activity…</p>
            ) : activityQ.isError ? (
              <p className="py-4 text-destructive">Unable to load activity.</p>
            ) : !activityQ.data?.foundItems.length ? (
              <p className="py-8 text-center text-muted-foreground">
                No activity recorded yet.
              </p>
            ) : (
              <div className="divide-y">
                {activityQ.data.foundItems.map((a) => (
                  <div key={a.id} className="py-3">
                    <p className="font-medium">{a.action}</p>
                    <p className="text-sm text-muted-foreground">
                      {a.description}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="px-2 py-1 text-sm">Page {page}</span>
              <Button
                variant="outline"
                size="sm"
                disabled={
                  !activityQ.data?.totalPages ||
                  page >= activityQ.data.totalPages
                }
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Dialog
        open={deactivateOpen}
        onOpenChange={(v) => {
          setDeactivateOpen(v)
          if (!v) {
            setReason("")
            setNote("")
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deactivate team member</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Choose a reason for deactivation.
          </p>
          <select
            className="h-10 w-full rounded-lg border bg-background px-3 text-sm"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          >
            <option value="">Select reason</option>
            {(reasonsQ.data ?? []).map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          {needsNote && (
            <Input
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note"
            />
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setReason("")}>
              Cancel
            </Button>
            <LoadingButton
              variant="destructive"
              disabled={!reason || (needsNote && !note.trim())}
              pending={deactivate.isPending}
              onClick={async () => {
                await deactivate.mutateAsync({
                  id,
                  reason,
                  note: needsNote ? note : undefined,
                })
                setReason("")
                setDeactivateOpen(false)
              }}
            >
              Deactivate
            </LoadingButton>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete team member?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This action permanently removes {m.firstName} {m.lastName} from the
            team.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <LoadingButton
              variant="destructive"
              pending={remove.isPending}
              onClick={async () => {
                await remove.mutateAsync(id)
                router.push("/settings/roles-permissions")
              }}
            >
              Delete member
            </LoadingButton>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
