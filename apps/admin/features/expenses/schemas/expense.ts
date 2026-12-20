import { z } from "zod"

export function lagosToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date())
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value
  return `${part("year")}-${part("month")}-${part("day")}`
}

export const expenseSchema = z
  .object({
    title: z.string().trim().min(1, "Enter an expense title.").max(120),
    vendor: z.string().min(1, "Select a media partner or other vendor."),
    vendorName: z.string().trim().max(120),
    transactionDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a transaction date.")
      .refine(
        (value) => value <= lagosToday(),
        "The date cannot be in the future."
      ),
    paymentMethod: z.enum(
      ["BANK_TRANSFER", "CASH", "CARD", "CHEQUE", "POS", "OTHER"],
      { error: "Select a payment method." }
    ),
    amount: z
      .number()
      .min(1, "Enter an amount of at least ₦1.")
      .max(Number.MAX_SAFE_INTEGER),
    paymentReference: z.string().trim().max(100),
    description: z.string().trim().max(1000),
  })
  .superRefine((values, context) => {
    if (values.vendor === "other" && !values.vendorName) {
      context.addIssue({
        code: "custom",
        path: ["vendorName"],
        message: "Enter the vendor name.",
      })
    }
  })

export type ExpenseFormValues = z.infer<typeof expenseSchema>
