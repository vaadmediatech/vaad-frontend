"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { Trash2Icon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import { useExpenseActions } from "../hooks/mutations/use-expense-actions"
import type { ExpenseDetails } from "../types"

export function ExpenseManage({ expense }: { expense: ExpenseDetails }) {
  const router = useRouter()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const { remove } = useExpenseActions()

  return (
    <>
      <ManageCollapsible
        actions={[
          {
            id: "delete",
            label: "Delete expense",
            icon: <Trash2Icon />,
            onSelect: () => setDeleteOpen(true),
          },
        ]}
      />
      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete expense"
        icon={<Trash2Icon />}
        description={`Remove ${expense.title || "this expense"} from the expense list? The record will be retained for the books.`}
        confirmLabel="Delete expense"
        onConfirm={async () => {
          await remove.mutateAsync(expense.expenseId)
          router.replace(adminRoutes.expenses)
        }}
      />
    </>
  )
}
