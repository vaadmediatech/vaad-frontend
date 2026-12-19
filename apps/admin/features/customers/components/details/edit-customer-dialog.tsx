"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FormField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useForm } from "react-hook-form"

import { useUpdateCustomer } from "../../hooks/mutations/use-manage-customer"
import {
  editCustomerSchema,
  type EditCustomerValues,
} from "../../schemas/edit-customer"
import type { CustomerDetails } from "../../types"
import { splitCustomerName } from "../../utils/customer-name"

export function EditCustomerDialog({
  customer,
  open,
  onOpenChange,
}: {
  customer: CustomerDetails
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <EditCustomerForm
          customer={customer}
          onClose={() => onOpenChange(false)}
        />
      )}
    </Dialog>
  )
}

function EditCustomerForm({
  customer,
  onClose,
}: {
  customer: CustomerDetails
  onClose: () => void
}) {
  const name = splitCustomerName(customer.name)
  const mutation = useUpdateCustomer(customer.customerId)
  const form = useForm<EditCustomerValues>({
    resolver: zodResolver(editCustomerSchema),
    defaultValues: {
      firstName: name.firstName,
      surname: name.surname,
      phoneNumber: customer.phoneNumber ?? "",
    },
  })
  const submit = form.handleSubmit(async (values) => {
    const fullName = [values.firstName, values.surname]
      .filter(Boolean)
      .join(" ")
    const input = {
      ...(fullName !== customer.name ? { fullName } : {}),
      ...(values.phoneNumber !== customer.phoneNumber
        ? { phoneNumber: values.phoneNumber }
        : {}),
    }
    if (!Object.keys(input).length) {
      onClose()
      return
    }
    try {
      await mutation.mutateAsync(input)
      onClose()
    } catch {
      // The API client reports the request error.
    }
  })
  return (
    <DialogContent variant="form" showCloseButton={!mutation.isPending}>
      <DialogHeader>
        <DialogTitle>Edit customer details</DialogTitle>
      </DialogHeader>
      <form noValidate onSubmit={submit} className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="First name"
            error={form.formState.errors.firstName?.message}
          >
            {(id) => (
              <Input
                id={id}
                {...form.register("firstName")}
                aria-invalid={!!form.formState.errors.firstName}
              />
            )}
          </FormField>
          <FormField
            label="Surname"
            error={form.formState.errors.surname?.message}
          >
            {(id) => (
              <Input
                id={id}
                {...form.register("surname")}
                aria-invalid={!!form.formState.errors.surname}
              />
            )}
          </FormField>
        </div>
        <FormField label="Email address">
          {(id) => <Input id={id} value={customer.email} disabled />}
        </FormField>
        <FormField
          label="Phone number"
          error={form.formState.errors.phoneNumber?.message}
        >
          {(id) => (
            <Input
              id={id}
              type="tel"
              {...form.register("phoneNumber")}
              aria-invalid={!!form.formState.errors.phoneNumber}
            />
          )}
        </FormField>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={mutation.isPending}
          >
            Cancel
          </Button>
          <LoadingButton type="submit" pending={mutation.isPending}>
            Save changes
          </LoadingButton>
        </DialogFooter>
      </form>
    </DialogContent>
  )
}
