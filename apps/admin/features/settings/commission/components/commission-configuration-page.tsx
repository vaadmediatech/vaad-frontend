"use client"

import { Card, CardContent } from "@vaad/ui/components/card"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { SectionError } from "@vaad/ui/components/section-error"
import { Skeleton } from "@vaad/ui/components/skeleton"

import { adminRoutes } from "@/constants/navigation"
import { useSettingsAccess } from "@/features/settings/hooks/use-settings-access"

import { useCommissionMutations } from "../hooks/mutations/use-commission-mutations"
import { useCommissionSettings } from "../hooks/queries/use-commission-settings"
import { BookingCommissionCard } from "./booking-commission-card"
import { ReferralCommissionCard } from "./referral-commission-card"

export function CommissionConfigurationPage() {
  const access = useSettingsAccess()
  const query = useCommissionSettings(access.canView)
  const mutations = useCommissionMutations()

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Commission Configuration"
        backHref={adminRoutes.settings}
      />
      {access.isPending ? (
        <CommissionConfigurationSkeleton />
      ) : access.isError ? (
        <SectionError onRetry={() => void access.refetch()} />
      ) : !access.canView ? (
        <Card>
          <CardContent>
            <div className="py-8 text-center text-sm text-muted-foreground">
              You don’t have permission to view commission settings.
            </div>
          </CardContent>
        </Card>
      ) : query.isPending ? (
        <CommissionConfigurationSkeleton />
      ) : query.isError ? (
        <SectionError onRetry={() => void query.refetch()} />
      ) : query.data ? (
        <div className="space-y-4">
          {!access.canManage && (
            <p className="text-sm text-muted-foreground">
              You have read-only access to these settings.
            </p>
          )}
          <BookingCommissionCard
            booking={query.data.bookingCommission}
            options={query.data.options}
            canManage={access.canManage}
            pending={mutations.booking.isPending}
            onSave={(input) => mutations.booking.mutateAsync(input)}
          />
          <ReferralCommissionCard
            reward={query.data.referralReward}
            options={query.data.options}
            platformCommission={
              query.data.bookingCommission.preview.platformCommission
            }
            canManage={access.canManage}
            pending={mutations.referral.isPending}
            onSave={(input) => mutations.referral.mutateAsync(input)}
          />
        </div>
      ) : null}
    </div>
  )
}

function CommissionConfigurationSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading commission settings">
      {[0, 1].map((card) => (
        <Card key={card}>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2 border-b pb-4">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-80 max-w-full" />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
              </div>
              <Skeleton className="h-28" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
