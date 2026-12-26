"use client"

import { isNotFoundError } from "@vaad/api-client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { SectionError } from "@vaad/ui/components/section-error"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { BarChart3Icon, ClipboardIcon, WalletIcon, XIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"
import { ViewBoardDialog } from "@/features/boards/components/board/details/view-board-dialog"
import { bookingStatusDefinitions } from "@/features/bookings/constants/status"
import { useBookingDetails } from "@/features/bookings/hooks/queries/use-bookings"

import { BookingInformation } from "./booking-information"
import { BookingPaymentDialog } from "./booking-payment-dialog"
import { BookingStatusMenu } from "./booking-status-menu"
import { CampaignDeploymentTracker } from "./campaign-deployment-tracker"
import { CancelBookingDialog } from "./cancel-booking-dialog"

export function BookingDetailsPage({ id }: { id: string }) {
  const router = useRouter()
  const [cancelOpen, setCancelOpen] = useState(false)
  const [boardOpen, setBoardOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const query = useBookingDetails(id)
  const booking = query.data
  return (
    <>
      <DashboardPageHeader title="Details" backHref={adminRoutes.bookings} />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading booking details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Booking"
          backHref={adminRoutes.bookings}
          backLabel="Back to bookings"
          onRetry={() => void query.refetch()}
        />
      ) : (
        booking && (
          <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
            <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
              <div className="flex flex-col items-center gap-2">
                <h2 className="font-semibold">{booking.reference || "—"}</h2>
                <StatusBadge
                  status={booking.bookingStatus || "unknown"}
                  definitions={bookingStatusDefinitions}
                />
              </div>
              <div className="mt-4">
                <ManageCollapsible
                  actions={[
                    {
                      id: "status",
                      label: "Change status",
                      icon: null,
                      content: (
                        <BookingStatusMenu
                          id={id}
                          status={booking.bookingStatus}
                          paymentStatus={
                            booking.payment?.status ??
                            booking.order?.paymentStatus
                          }
                        />
                      ),
                    },
                    {
                      id: "report",
                      label: "Campaign report",
                      icon: <BarChart3Icon />,
                      onSelect: () => {
                        // if (booking.deploymentStatus !== "LIVE") {
                        //   toast.error("Booking not confirmed yet", {
                        //     description:
                        //       "Campaign reports are only available once the booking is confirmed and the campaign goes live.",
                        //   })
                        //   return
                        // }
                        router.push(adminRoutes.bookingCampaignReport(id))
                      },
                    },
                    {
                      id: "board",
                      label: "View board",
                      icon: <ClipboardIcon />,
                      disabled: !booking.board?.id,
                      onSelect: () => setBoardOpen(true),
                    },
                    {
                      id: "transaction",
                      label: "View transaction",
                      icon: <WalletIcon />,
                      disabled:
                        (booking.payment?.status ??
                          booking.order?.paymentStatus) !== "PAID",
                      onSelect: () => setPaymentOpen(true),
                    },
                    {
                      id: "cancel",
                      label: "Cancel booking",
                      icon: <XIcon />,
                      disabled: booking.bookingStatus === "CANCELLED",
                      onSelect: () => setCancelOpen(true),
                    },
                  ]}
                />
              </div>
              <ViewBoardDialog
                id={booking.board?.id}
                open={boardOpen}
                onOpenChange={setBoardOpen}
              />
              <CancelBookingDialog
                id={id}
                open={cancelOpen}
                onOpenChange={setCancelOpen}
              />
              <BookingPaymentDialog
                booking={booking}
                open={paymentOpen}
                onOpenChange={setPaymentOpen}
              />
            </aside>
            <div className="flex min-w-0 flex-col gap-4">
              <BookingInformation booking={booking} />
              <CampaignDeploymentTracker booking={booking} id={id} />
            </div>
          </div>
        )
      )}
    </>
  )
}
