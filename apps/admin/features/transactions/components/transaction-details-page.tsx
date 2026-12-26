"use client"

import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { adminRoutes } from "@/constants/navigation"
import { isNotFoundError } from "@/features/overview/utils/is-not-found-error"

import { useTransactionDetails } from "../hooks/queries/use-transaction-details"
import { TransactionDetailsContent } from "./transaction-details-content"

export function TransactionDetailsPage({ id }: { id: string }) {
  const query = useTransactionDetails(id)
  return (
    <>
      <DashboardPageHeader title="Details" backHref={adminRoutes.revenue} />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading transaction details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Transaction"
          onRetry={() => void query.refetch()}
        />
      ) : (
        <TransactionDetailsContent payment={query.data} />
      )}
    </>
  )
}
