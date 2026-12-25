"use client"

import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { SectionError } from "@vaad/ui/components/section-error"
import { useMemo } from "react"

import { adminRoutes } from "@/constants/navigation"

import { useRoles, useRoleSections } from "../hooks/queries/use-team-settings"
import { useSettingsAccess } from "../hooks/use-settings-access"
import { useAdminProfile } from "../profile/hooks/queries/use-admin-profile"
import { InviteDialog } from "./roles-team/invite-dialog"
import { PermissionsMatrix } from "./roles-team/permissions-matrix"
import { TeamMembersSection } from "./roles-team/team-members-section"

export function RolesTeamPage() {
  const profile = useAdminProfile()
  const access = useSettingsAccess()
  const rolesQuery = useRoles(access.canView)
  const sectionsQuery = useRoleSections(access.canView)
  const roles = rolesQuery.data ?? []
  const sections = sectionsQuery.data ?? []
  const ownPermissions = profile.data?.permissions
  const superAdmin = profile.data?.superAdmin ?? false
  const ceiling = useMemo(
    () =>
      new Set(
        (ownPermissions ?? []).flatMap((permission) =>
          permission.access === "MANAGE"
            ? [`${permission.section}:VIEW`, `${permission.section}:MANAGE`]
            : [`${permission.section}:VIEW`]
        )
      ),
    [ownPermissions]
  )

  if (profile.isError) {
    return (
      <main className="min-w-0 space-y-6">
        <DashboardPageHeader
          title="Roles & Permissions"
          backHref={adminRoutes.settings}
        />
        <SectionError onRetry={() => void profile.refetch()} />
      </main>
    )
  }

  if (!profile.isPending && !access.canView) {
    return (
      <main className="min-w-0 space-y-6">
        <DashboardPageHeader
          title="Roles & Permissions"
          backHref={adminRoutes.settings}
        />
        <p className="mt-2 text-sm text-muted-foreground">
          You do not have permission to view Settings.
        </p>
      </main>
    )
  }

  return (
    <main className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="Roles & Permissions"
        backHref={adminRoutes.settings}
        actions={
          access.canManage ? (
            <InviteDialog
              roles={roles}
              canSuper={superAdmin}
              sections={sections}
              ceiling={ceiling}
            />
          ) : undefined
        }
      />

      <TeamMembersSection enabled={access.canView} />

      <PermissionsMatrix
        roles={roles}
        sections={sections}
        rolesLoading={rolesQuery.isPending}
        sectionsLoading={sectionsQuery.isPending}
        rolesError={rolesQuery.isError}
        sectionsError={sectionsQuery.isError}
        onRetry={() => {
          void rolesQuery.refetch()
          void sectionsQuery.refetch()
        }}
        canManage={access.canManage}
        ceiling={ceiling}
      />
    </main>
  )
}
