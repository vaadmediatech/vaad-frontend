"use client"

import { Button } from "@vaad/ui/components/button"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { UserRoundIcon, WalletIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import {
  refundStatusDefinitions,
  transactionStatusDefinitions,
} from "../constants/status"
import type { TransactionDetails } from "../types"
import { TransactionBookings } from "./transaction-bookings"
import { TransactionInformation } from "./transaction-information"
import { TransactionRefundDialog } from "./transaction-refund-dialog"

export function TransactionDetailsContent({
  payment,
}: {
  payment: TransactionDetails
}) {
  const [refundOpen, setRefundOpen] = useState(false)
  return (
    <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
      <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-semibold">{payment.reference || "—"}</h2>
          {payment.refundStatus ? (
            <StatusBadge
              status={payment.refundStatus}
              definitions={refundStatusDefinitions}
            />
          ) : (
            <StatusBadge
              status={payment.status}
              definitions={transactionStatusDefinitions}
            />
          )}
        </div>
        <div className="mt-4">
          <ManageCollapsible
            actions={[
              {
                id: "customer",
                label: "Customer profile",
                icon: <UserRoundIcon />,
                disabled: !payment.customer?.id,
                content: payment.customer?.id ? (
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    nativeButton={false}
                    render={
                      <Link
                        href={adminRoutes.customerDetails(payment.customer.id)}
                      />
                    }
                  >
                    <UserRoundIcon className="text-primary" /> Customer profile
                  </Button>
                ) : undefined,
              },
              {
                id: "refund",
                label: "Initiate refund",
                icon: <WalletIcon />,
                onSelect: () => setRefundOpen(true),
              },
            ]}
          />
        </div>
      </aside>
      <div className="flex min-w-0 flex-col gap-4">
        <TransactionInformation payment={payment} />
        <TransactionBookings
          bookings={payment.bookings ?? []}
          currency={payment.currency}
        />
      </div>
      <TransactionRefundDialog
        payment={payment}
        open={refundOpen}
        onOpenChange={setRefundOpen}
      />
    </div>
  )
}
