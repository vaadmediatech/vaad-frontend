"use client"

import { formatCurrency } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { StatusBadge } from "@vaad/ui/components/status-badge"

import {
  transactionMethodLabels,
  transactionStatusDefinitions,
} from "../constants/status"
import { transactionPaymentDate } from "../lib/transaction-format"
import type { TransactionDetails, TransactionMethod } from "../types"
import { TransactionReceiptDialog } from "./transaction-receipt-dialog"

export function TransactionInformation({
  payment,
}: {
  payment: TransactionDetails
}) {
  const method = payment.method
    ? (transactionMethodLabels[payment.method as TransactionMethod] ??
      payment.method)
    : "—"
  const amount = formatCurrency(payment.amount, {
    currency: payment.currency || "NGN",
  })
  const rows = [
    ["Transaction ID", payment.reference || "—"],
    ["Payment reference", payment.paymentReference || "—"],
    [payment.status === "PAID" ? "Amount paid" : "Amount", amount],
    ["Payment method", method],
    ["Payment date", transactionPaymentDate(payment.paidAt)],
  ]
  return (
    <>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Customer Information" />
        <DashboardSectionContent>
          <DescriptionList className="grid-cols-1 sm:grid-cols-1">
            {[
              [
                "Customer name",
                payment.customer?.name || payment.customer?.email || "—",
              ],
              ["Email address", payment.customer?.email || "—"],
              ["Phone number", payment.customer?.phoneNumber || "—"],
            ].map(([label, value]) => (
              <DescriptionListItem key={label} className="sm:grid-cols-2">
                <DescriptionListTerm>{label}</DescriptionListTerm>
                <DescriptionListValue>{value}</DescriptionListValue>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </DashboardSectionContent>
      </DashboardSection>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader
          title="Transaction Details"
          action={<TransactionReceiptDialog payment={payment} />}
        />
        <DashboardSectionContent>
          <DescriptionList className="grid-cols-1 sm:grid-cols-1">
            {rows.map(([label, value]) => (
              <DescriptionListItem key={label} className="sm:grid-cols-2">
                <DescriptionListTerm>{label}</DescriptionListTerm>
                <DescriptionListValue>{value}</DescriptionListValue>
              </DescriptionListItem>
            ))}
            <DescriptionListItem className="sm:grid-cols-2">
              <DescriptionListTerm>Payment status</DescriptionListTerm>
              <DescriptionListValue>
                <StatusBadge
                  status={payment.status}
                  definitions={transactionStatusDefinitions}
                />
              </DescriptionListValue>
            </DescriptionListItem>
          </DescriptionList>
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
