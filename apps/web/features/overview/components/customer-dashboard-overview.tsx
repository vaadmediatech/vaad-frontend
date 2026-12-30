"use client"

import { formatCurrency, formatDate } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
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
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import { Stat, StatLabel, StatValue } from "@vaad/ui/components/stat"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { ArrowRightIcon, ReceiptTextIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { BoardAvailability } from "@/features/billboards/components/board-availability"
import { PaymentDetailsDialog } from "@/features/payments/components/payment-details-dialog"
import { useWatchlist } from "@/features/watchlist/hooks/queries/use-watchlist"

import {
  useActiveCampaigns,
  useCustomerDashboardStats,
  useOutstandingPayment,
  useRecentDashboardActivity,
} from "../hooks/queries/use-customer-overview"

const deploymentStageColors: Record<string, string> = {
  AWAITING_DEPLOYMENT: "bg-amber-800",
  DISPATCH_TO_SITE: "bg-orange-500",
  INSTALLATION_ONGOING: "bg-yellow-400",
  LIVE: "bg-emerald-500",
  MONITORING: "bg-sky-500",
  COMPLETED: "bg-rose-500",
}

export function CustomerDashboardOverview({ userId }: { userId: string }) {
  const stats = useCustomerDashboardStats(Boolean(userId))
  const outstanding = useOutstandingPayment(Boolean(userId))
  const campaigns = useActiveCampaigns(Boolean(userId))
  const activities = useRecentDashboardActivity(Boolean(userId))
  const watchlist = useWatchlist(userId, { search: "", availability: "all" })
  const [invoiceOpen, setInvoiceOpen] = useState(false)
  const payment = outstanding.data
  const expiresInDays =
    payment?.expiresInHours == null
      ? null
      : Math.max(1, Math.ceil(payment.expiresInHours / 24))

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Dashboard" />

      <section
        aria-label="Dashboard statistics"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        {[
          ["Total Bookings", stats.data?.totalBookings],
          ["Active Campaigns", stats.data?.activeCampaigns],
          ["Pending Requests", stats.data?.pendingConfirmation],
          ["Completed", stats.data?.completed],
        ].map(([label, value]) => (
          <Stat key={String(label)}>
            <StatLabel>{label}</StatLabel>
            {stats.isPending ? (
              <div className="h-8 animate-pulse rounded bg-muted" />
            ) : (
              <StatValue>{value ?? "—"}</StatValue>
            )}
          </Stat>
        ))}
        {stats.isError && (
          <p
            role="alert"
            className="text-sm text-destructive sm:col-span-2 xl:col-span-4"
          >
            Dashboard statistics could not be loaded.
          </p>
        )}
      </section>

      {payment && (
        <>
          <DashboardSection variant="primary-subtle">
            <DashboardSectionContent>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-semibold">Outstanding Payment</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Booking {payment.bookingRef} is awaiting payment. Complete
                    your payment to proceed.
                  </p>
                  <Button className="mt-3" onClick={() => setInvoiceOpen(true)}>
                    <ReceiptTextIcon /> View Invoice
                  </Button>
                </div>
                <div className="shrink-0 sm:text-right">
                  {expiresInDays != null && (
                    <StatusBadge
                      className="mb-2"
                      size="sm"
                      status="expiring"
                      definitions={{
                        expiring: {
                          label: `Expires in ${expiresInDays} ${expiresInDays === 1 ? "day" : "days"}`,
                          tone: "danger",
                        },
                      }}
                    />
                  )}
                  <p className="text-xl font-semibold">
                    {formatCurrency(payment.amount)}
                  </p>
                </div>
              </div>
            </DashboardSectionContent>
          </DashboardSection>
        </>
      )}
      {payment && (
        <PaymentDetailsDialog
          orderId={payment.orderId}
          userId={userId}
          open={invoiceOpen}
          onOpenChange={setInvoiceOpen}
        />
      )}

      <DashboardSection>
        <DashboardSectionHeader
          title="Active Campaigns"
          action={
            <Button
              variant="link"
              nativeButton={false}
              render={<Link href="/dashboard/bookings" />}
            >
              View all
            </Button>
          }
        />
        <DashboardSectionContent>
          {campaigns.isPending ? (
            <Loading className="min-h-40" label="Loading campaigns…" />
          ) : campaigns.isError ? (
            <SectionError onRetry={() => void campaigns.refetch()} />
          ) : campaigns.data?.foundItems.length ? (
            <div className="space-y-3">
              {campaigns.data.foundItems.map((campaign) => (
                <article
                  key={campaign.bookingId}
                  className="space-y-3 rounded-xl border p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{campaign.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Booking {campaign.reference} · {campaign.mediaType}
                      </p>
                    </div>
                    <StatusBadge status={campaign.deploymentLabel} />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Campaign deployment progress</span>
                    <span>
                      {campaign.progress.step}/{campaign.progress.total}
                    </span>
                  </div>
                  <ol
                    aria-label={`Campaign progress ${campaign.progress.step} of ${campaign.progress.total}`}
                    className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-muted-foreground sm:grid-cols-3 lg:grid-cols-6"
                  >
                    {campaign.stages.map((stage) => (
                      <li
                        key={`${campaign.bookingId}-${stage.label}`}
                        className="min-w-0"
                      >
                        <span
                          aria-hidden="true"
                          className={`mb-1 block h-1 rounded-full ${stage.state === "UPCOMING" ? "bg-muted" : (deploymentStageColors[stage.status] ?? "bg-primary")}`}
                        />
                        <span
                          className={
                            stage.state === "CURRENT"
                              ? "font-semibold text-foreground"
                              : stage.state === "COMPLETED"
                                ? "font-medium text-foreground"
                                : ""
                          }
                        >
                          {stage.label}
                        </span>
                        {stage.date && (
                          <span className="mt-1 block font-normal text-muted-foreground">
                            {formatDate(stage.date)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              className="min-h-40"
              media={null}
              title="No Active Campaigns Yet"
              description="Your active campaigns will appear here once your bookings are confirmed and campaigns are underway."
            />
          )}
        </DashboardSectionContent>
      </DashboardSection>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardSection>
          <DashboardSectionHeader
            title="Recent Activity"
            action={
              <Button
                variant="link"
                nativeButton={false}
                render={<Link href="/dashboard/notifications" />}
              >
                View all
              </Button>
            }
          />
          <DashboardSectionContent>
            {activities.isPending ? (
              <Loading className="min-h-48" label="Loading recent activity…" />
            ) : activities.isError ? (
              <SectionError onRetry={() => void activities.refetch()} />
            ) : activities.data?.foundItems.length ? (
              <ItemGroup>
                {activities.data.foundItems.map((activity) => (
                  <Item
                    key={activity.notificationId}
                    render={
                      <Link
                        href={
                          activity.category === "PAYMENTS"
                            ? "/dashboard/transactions"
                            : "/dashboard/bookings"
                        }
                      />
                    }
                  >
                    <ItemContent>
                      <ItemTitle>{activity.title}</ItemTitle>
                      <ItemDescription>{activity.message}</ItemDescription>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(activity.createdAt)}
                      </p>
                    </ItemContent>
                    <ArrowRightIcon
                      className="size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </Item>
                ))}
              </ItemGroup>
            ) : (
              <EmptyState
                className="min-h-48"
                media={null}
                title="No Recent Activity"
                description="Your recent bookings, payments and campaign updates will appear here as you use VAAD."
              />
            )}
          </DashboardSectionContent>
        </DashboardSection>

        <DashboardSection>
          <DashboardSectionHeader
            title="Watch Board List"
            action={
              <Button
                variant="link"
                nativeButton={false}
                render={<Link href="/dashboard/watchlist" />}
              >
                View all
              </Button>
            }
          />
          <DashboardSectionContent>
            {watchlist.isPending ? (
              <Loading className="min-h-48" label="Loading watchlist…" />
            ) : watchlist.isError ? (
              <SectionError onRetry={() => void watchlist.refetch()} />
            ) : watchlist.watchedBoards.length ? (
              <ItemGroup spacing="none">
                {watchlist.watchedBoards.slice(0, 5).map((board, index) => (
                  <div key={board._id}>
                    <Item
                      size="comfortable"
                      render={<Link href={`/billboards/${board._id}`} />}
                    >
                      <ItemContent>
                        <ItemTitle>
                          {board.productType || board.mediaType}
                        </ItemTitle>
                        <ItemDescription>
                          {[board.city, board.state].filter(Boolean).join(", ")}
                        </ItemDescription>
                      </ItemContent>
                      <BoardAvailability board={board} />
                    </Item>
                    {index <
                      Math.min(watchlist.watchedBoards.length, 5) - 1 && (
                      <ItemSeparator className="my-0 bg-[#F1F1F1]" />
                    )}
                  </div>
                ))}
              </ItemGroup>
            ) : (
              <EmptyState
                className="min-h-48"
                media={null}
                title="Your Watchlist Is Empty"
                description="Add billboards to your watchlist to keep track of them and get notified when they become available."
              />
            )}
          </DashboardSectionContent>
        </DashboardSection>
      </div>
    </div>
  )
}
