"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FormField } from "@vaad/ui/components/form-field"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { useDiscountOptions } from "../../hooks/queries/use-board-options"
import { DiscountForm } from "./discount-form"

export function DiscountPicker({
  value,
  onChange,
}: {
  value?: string
  onChange: (id: string) => void
}) {
  const options = useDiscountOptions()
  const [open, setOpen] = useState(false)
  const [created, setCreated] = useState<{ id: string; name: string } | null>(
    null
  )
  const discounts = (options.data ?? []).map((item) => ({
    id: item._id,
    name: item.name,
  }))
  if (created && !discounts.some((item) => item.id === created.id))
    discounts.push(created)
  return (
    <div className="space-y-2">
      <FormField label="Add discount">
        {(id) => (
          <SearchableSelect
            id={id}
            options={[
              ...discounts.map((item) => ({
                value: item.id,
                label: item.name,
              })),
              ...(value ? [{ value: "none", label: "No discount" }] : []),
            ]}
            value={value ?? ""}
            onChange={(id) => onChange(id === "none" ? "" : id)}
            placeholder="Select discount"
            searchPlaceholder="Search discount"
            emptyText="No discounts found."
            action={(close) => (
              <Button
                type="button"
                variant="link"
                size="default"
                onClick={() => {
                  close()
                  setOpen(true)
                }}
              >
                <PlusIcon /> Add discount
              </Button>
            )}
          />
        )}
      </FormField>
      {options.isError && (
        <Button
          type="button"
          variant="ghost"
          onClick={() => void options.refetch()}
        >
          Retry discounts
        </Button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent variant="form">
          <div className="border-b pb-4">
            <DialogHeader>
              <DialogTitle>Add New Discount</DialogTitle>
              <DialogDescription className="sr-only">
                Create a discount for this board.
              </DialogDescription>
            </DialogHeader>
          </div>
          {open && (
            <DiscountForm
              fromBoard
              onCancel={() => setOpen(false)}
              onCreated={(id, name) => {
                setCreated({ id, name })
                onChange(id)
                setOpen(false)
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
