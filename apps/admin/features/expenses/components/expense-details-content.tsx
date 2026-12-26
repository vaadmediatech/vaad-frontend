"use client"

import type { ExpenseDetails } from "../types"
import { ExpenseInformation } from "./expense-information"
import { ExpenseManage } from "./expense-manage"
import { ExpenseReceipt } from "./expense-receipt"

export function ExpenseDetailsContent({
  expense,
}: {
  expense: ExpenseDetails
}) {
  return (
    <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
      <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-semibold">{expense.reference || "—"}</h2>
        </div>
        <div className="mt-4">
          <ExpenseManage expense={expense} />
        </div>
      </aside>
      <div className="flex min-w-0 flex-col gap-4">
        <ExpenseInformation expense={expense} />
        <ExpenseReceipt receipt={expense.receipt} />
      </div>
    </div>
  )
}
