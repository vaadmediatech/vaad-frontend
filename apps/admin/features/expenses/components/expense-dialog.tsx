"use client"

import { UploadProvider } from "@vaad/hooks/upload-provider"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vaad/ui/components/dialog"
import { Separator } from "@vaad/ui/components/separator"
import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { uploadExpenseReceipt } from "../services/api"
import { ExpenseForm } from "./expense-form"

export function ExpenseDialog() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <PlusIcon /> Add Expense
      </DialogTrigger>
      <DialogContent variant="form" size="large">
        <DialogHeader>
          <DialogTitle>Record an Expense</DialogTitle>
        </DialogHeader>
        <Separator />
        {open && (
          <UploadProvider upload={uploadExpenseReceipt}>
            <ExpenseForm onClose={() => setOpen(false)} />
          </UploadProvider>
        )}
      </DialogContent>
    </Dialog>
  )
}
