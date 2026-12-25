"use client"

import { Button } from "@vaad/ui/components/button"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { Eye, SquarePen } from "lucide-react"

import { DeleteRoleButton } from "../components/roles-team/role-dialogs"
import type { AdminRole } from "../types"

const column = createTableColumns<AdminRole>()

export function createRoleColumns({
  canManage,
  onOpenRole,
}: {
  canManage: boolean
  onOpenRole: (role: AdminRole, readOnly: boolean) => void
}) {
  return column.columns([
    column.accessor("name", {
      header: "Role",
      cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    }),
    column.accessor("description", {
      header: "Description",
      cell: ({ getValue }) =>
        getValue() || <span className="text-muted-foreground">—</span>,
    }),
    column.display({
      id: "permissions",
      header: "Permissions",
      cell: ({ row }) => (
        <Button
          type="button"
          size="sm"
          variant="outline-primary"
          aria-label={`View ${row.original.name} permissions`}
          onClick={() => onOpenRole(row.original, true)}
        >
          <Eye aria-hidden="true" />
          View
        </Button>
      ),
    }),
    column.display({
      id: "action",
      header: "Actions",
      cell: ({ row }) =>
        canManage ? (
          <div className="flex min-w-max items-center gap-2">
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              aria-label={`Edit ${row.original.name} permissions`}
              title="Edit permissions"
              onClick={() => onOpenRole(row.original, false)}
            >
              <SquarePen aria-hidden="true" />
            </Button>
            <DeleteRoleButton role={row.original} />
          </div>
        ) : (
          "—"
        ),
    }),
  ])
}
