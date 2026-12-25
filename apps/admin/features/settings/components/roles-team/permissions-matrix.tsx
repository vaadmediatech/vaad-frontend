"use client"

import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { useState } from "react"

import { createRoleColumns } from "../../columns/role-columns"
import type { AdminRole, RoleSection } from "../../types"
import { EditRoleDrawer, RoleDialog } from "./role-dialogs"

export function PermissionsMatrix({
  roles,
  sections,
  rolesLoading,
  sectionsLoading,
  rolesError,
  sectionsError,
  onRetry,
  canManage,
  ceiling,
}: {
  roles: AdminRole[]
  sections: RoleSection[]
  rolesLoading: boolean
  sectionsLoading: boolean
  rolesError: boolean
  sectionsError: boolean
  onRetry: () => void
  canManage: boolean
  ceiling: Set<string>
}) {
  const [activeRole, setActiveRole] = useState<{
    role: AdminRole
    readOnly: boolean
  } | null>(null)
  const customRoles = roles.filter((role) => !role.isSystem)
  const columns = createRoleColumns({
    canManage,
    onOpenRole: (role, readOnly) => setActiveRole({ role, readOnly }),
  })
  const table = useDataTable({
    columns,
    data: customRoles,
    mode: "local",
    defaultPageSize: 10,
    pageKey: "rolePage",
    pageSizeKey: "roleLimit",
  })

  return (
    <>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader
          title="Roles & Permissions"
          action={
            canManage && <RoleDialog sections={sections} ceiling={ceiling} />
          }
        />
        <DashboardSectionContent>
          {rolesError || sectionsError ? (
            <SectionError onRetry={onRetry} />
          ) : rolesLoading || sectionsLoading ? (
            <TableSkeleton
              columns={["Role", "Description", "Permission", "Actions"]}
              rows={5}
            />
          ) : (
            <>
              <DataTableBody
                table={table.table}
                emptyState={{
                  title: "No roles added yet",
                  description:
                    "Create a role to give your team the right level of access.",
                  actions: canManage ? (
                    <RoleDialog sections={sections} ceiling={ceiling} />
                  ) : undefined,
                }}
              />
              {customRoles.length > 0 && (
                <div className="mt-4">
                  <DataTableFooter {...table} />
                </div>
              )}
            </>
          )}
        </DashboardSectionContent>
      </DashboardSection>
      {activeRole && (
        <EditRoleDrawer
          role={activeRole.role}
          sections={sections}
          ceiling={ceiling}
          readOnly={activeRole.readOnly || !canManage}
          open
          onOpenChange={(open) => {
            if (!open) setActiveRole(null)
          }}
        />
      )}
    </>
  )
}
