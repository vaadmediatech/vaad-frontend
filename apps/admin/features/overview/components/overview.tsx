import { Badge } from "@vaad/ui/components/badge"
import { buttonVariants } from "@vaad/ui/components/button"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard-page-header"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import { EmptyState } from "@vaad/ui/components/empty-state"
import {
  Stat,
  StatChange,
  StatDescription,
  StatLabel,
  StatValue,
} from "@vaad/ui/components/stat"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

import { ActivityHistory } from "./activity-history"
import { ConfirmDialogPreview } from "./confirm-dialog-preview"
import { DeploymentPreview } from "./deployment-preview"
import { GalleryPreview } from "./gallery-preview"
import { LocationPreview } from "./location-preview"
import { PaymentPreview } from "./payment-preview"

const metrics = [
  "Total billboards",
  "Active campaigns",
  "Pending bookings",
  "Revenue",
]

export function Overview() {
  return (
    <>
      <DashboardPageHeader
        title="Dashboard"
        actions={
          <Link
            href="/boards"
            className={buttonVariants({ className: "px-4" })}
          >
            <PlusIcon aria-hidden="true" />
            Add board
          </Link>
        }
      />
      <DashboardSection variant="outlined">
        <DashboardSectionContent>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((label) => (
              <Stat key={label}>
                <StatLabel>{label}</StatLabel>
                <div className="flex items-baseline gap-2">
                  <StatValue>0</StatValue>
                  <StatChange>--%</StatChange>
                </div>
                <StatDescription>Compared to last week</StatDescription>
              </Stat>
            ))}
          </div>
        </DashboardSectionContent>
      </DashboardSection>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid gap-6">
          <DashboardSection>
            <DashboardSectionHeader
              title="Booking overview"
              action={
                <Link
                  href="/bookings"
                  className={buttonVariants({
                    variant: "link",
                    className: "h-auto p-0",
                  })}
                >
                  View report
                </Link>
              }
            />
            <DashboardSectionContent>
              <EmptyState
                title="No bookings yet"
                description="Once customers start booking your billboards, you'll see your booking summary here."
              />
            </DashboardSectionContent>
          </DashboardSection>
          <DashboardSection>
            <DashboardSectionHeader
              title="Needs your attention"
              action={<Badge variant="destructive">0 items</Badge>}
            />
            <DashboardSectionContent>
              <EmptyState
                title="You're all caught up!"
                description="There are no pending actions requiring your attention right now."
              />
            </DashboardSectionContent>
          </DashboardSection>
        </div>
        <DashboardSection>
          <DashboardSectionHeader
            title="Campaign deployment"
            action={
              <Link
                href="/bookings"
                className={buttonVariants({
                  variant: "link",
                  className: "h-auto p-0",
                })}
              >
                View all
              </Link>
            }
          />
          <DashboardSectionContent>
            <EmptyState
              title="No active campaigns"
              description="Campaign deployment updates will appear here once a booking is confirmed and a campaign is created."
            />
          </DashboardSectionContent>
        </DashboardSection>
      </div>
      <ActivityHistory />
      <LocationPreview />
      <ConfirmDialogPreview />
      <GalleryPreview />
      <PaymentPreview />
      <DeploymentPreview />
      <DashboardSection>
        <DashboardSectionContent>
          <EmptyState
            title="No Boards Yet"
            description="Uploaded boards will appear here. Add board to start."
            actions={
              <Link
                href="/boards"
                className={buttonVariants({ size: "lg", className: "px-5" })}
              >
                <PlusIcon aria-hidden="true" />
                Add board
              </Link>
            }
          />
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
