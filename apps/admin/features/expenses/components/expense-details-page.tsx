"use client"

import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { adminRoutes } from "@/constants/navigation"

import { useExpenseDetails } from "../hooks/queries/use-expense-details"
import { ExpenseDetailsContent } from "./expense-details-content"

export function ExpenseDetailsPage({ id }: { id: string }) {
  const query = useExpenseDetails(id)

  return (
    <>
      <DashboardPageHeader title="Details" backHref={adminRoutes.expenses} />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading expense details…"
        />
      ) : query.isError ? (
        <SectionError onRetry={() => void query.refetch()} />
      ) : (
        <ExpenseDetailsContent expense={query.data} />
      )}
    </>
  )
}
