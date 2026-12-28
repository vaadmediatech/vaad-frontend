"use client"

import { SessionGate } from "@vaad/auth/client"
import {
  DashboardContent,
  DashboardHeader,
  DashboardNavigation,
  DashboardShell,
  DashboardSidebar,
} from "@vaad/ui/components/dashboard"
import {
  type NotificationData,
  NotificationProvider,
} from "@vaad/ui/components/notification"
import type { ReactNode } from "react"

import {
  dashboardNavigation,
  dashboardRoutes,
} from "@/constants/dashboard-navigation"

import { DashboardCommandPalette } from "./dashboard-command-palette"
import { DashboardNotifications } from "./dashboard-notifications"
import { AuthenticatedUserMenu } from "./user-menu"

const initialNotifications: NotificationData[] = []

export function DashboardWorkspace({
  children,
  defaultOpen,
}: {
  children: ReactNode
  defaultOpen: boolean
}) {
  return (
    <SessionGate
      audience="users"
      loginHref="/auth/login"
      renewHref="/auth/renew"
    >
      <NotificationProvider initialItems={initialNotifications}>
        <DashboardShell
          defaultOpen={defaultOpen}
          sidebar={
            <DashboardSidebar
              homeHref={dashboardRoutes.home}
              footer={
                <DashboardNavigation
                  items={dashboardNavigation.footer}
                  label="Account navigation"
                />
              }
            >
              <DashboardNavigation items={dashboardNavigation.main} />
            </DashboardSidebar>
          }
        >
          <DashboardHeader
            search={<DashboardCommandPalette />}
            actions={
              <>
                <DashboardNotifications />
                <AuthenticatedUserMenu showLogoutProgress />
              </>
            }
          />
          <DashboardContent>{children}</DashboardContent>
        </DashboardShell>
      </NotificationProvider>
    </SessionGate>
  )
}
