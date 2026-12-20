import { z } from "zod"

export const exportTransactionsSchema = z
  .object({
    range: z.enum(["all", "last7days", "last30days", "custom"]),
    from: z.string(),
    to: z.string(),
    status: z.enum(["all", "PAID", "PENDING", "FAILED"]),
    method: z.enum([
      "all",
      "CARD",
      "BANK_TRANSFER",
      "BANK",
      "USSD",
      "MOBILE_MONEY",
      "QR",
      "OTHER",
    ]),
  })
  .superRefine((values, context) => {
    if (
      values.range === "custom" &&
      (!values.from || !values.to || values.from > values.to)
    ) {
      context.addIssue({
        code: "custom",
        path: ["from"],
        message: "Select a valid date range.",
      })
    }
  })

export type ExportTransactionsValues = z.infer<typeof exportTransactionsSchema>
