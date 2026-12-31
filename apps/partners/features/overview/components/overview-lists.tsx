"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
} from "@vaad/ui/components/item"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"
import { Fragment } from "react"

import { partnerRoutes } from "@/constants/navigation"
import { usePartnerNavigation } from "@/features/dashboard/hooks/use-partner-navigation"

const previewActivities = [
  [
    "Billboard booking received",
    "A booking was made for one of your billboards",
    "10:30 AM",
    partnerRoutes.bookings,
  ],
  [
    "Billboard approved",
    "One of your submitted billboards was approved",
    "10:15 AM",
    partnerRoutes.boards,
  ],
  [
    "New billboard submitted",
    "Your board is awaiting admin approval",
    "9:45 AM",
    partnerRoutes.boards,
  ],
  [
    "Billboard booking received",
    "A booking was made for one of your billboards",
    "9:30 AM",
    partnerRoutes.bookings,
  ],
] as const
const previewBookings = ["04", "08", "12"]

export function OverviewLists() {
  const { preview, link } = usePartnerNavigation()
  const populated = preview === "submitted"
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <DashboardSection>
        <DashboardSectionHeader
          title="Recent Activity"
          action={
            <Button
              variant="link"
              nativeButton={false}
              render={<Link href={link(partnerRoutes.notifications)} />}
            >
              View all
            </Button>
          }
        />
        <DashboardSectionContent>
          {populated ? (
            <ItemGroup>
              {previewActivities.map(([title, message, time, route]) => (
                <Item
                  key={time}
                  size="comfortable"
                  render={<Link href={link(route)} />}
                >
                  <ItemContent>
                    <ItemTitle>{title}</ItemTitle>
                    <ItemDescription>{message}</ItemDescription>
                    <p className="text-xs text-muted-foreground">
                      Today · {time}
                    </p>
                  </ItemContent>
                  <ChevronRightIcon aria-hidden className="size-4" />
                </Item>
              ))}
            </ItemGroup>
          ) : (
            <EmptyState
              className="min-h-56"
              title={
                preview
                  ? "No recent activity yet"
                  : "Recent activity unavailable"
              }
              description="Your recent activity will appear here."
            />
          )}
        </DashboardSectionContent>
      </DashboardSection>
      <DashboardSection>
        <DashboardSectionHeader
          title="Upcoming Bookings"
          action={
            <Button
              variant="link"
              nativeButton={false}
              render={<Link href={link(partnerRoutes.bookings)} />}
            >
              View all
            </Button>
          }
        />
        <DashboardSectionContent>
          {populated ? (
            <ItemGroup spacing="none">
              {previewBookings.map((day) => (
                <Fragment key={day}>
                  <Item
                    size="comfortable"
                    render={<Link href={link(partnerRoutes.bookings)} />}
                  >
                    <div className="text-center font-semibold">
                      <span className="block text-xs font-normal text-muted-foreground">
                        NOV
                      </span>
                      {day}
                    </div>
                    <ItemContent>
                      <ItemTitle>Billboard booking received</ItemTitle>
                      <ItemDescription>
                        A booking was made for one of your billboards
                      </ItemDescription>
                    </ItemContent>
                    <StatusBadge
                      status="Upcoming"
                      definitions={{
                        Upcoming: { label: "Upcoming", tone: "warning-soft" },
                      }}
                    />
                  </Item>
                  <ItemSeparator />
                </Fragment>
              ))}
            </ItemGroup>
          ) : (
            <EmptyState
              className="min-h-56"
              title={
                preview
                  ? "No upcoming bookings yet"
                  : "Upcoming bookings unavailable"
              }
              description="All booked boards will appear here."
            />
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </div>
  )
}
