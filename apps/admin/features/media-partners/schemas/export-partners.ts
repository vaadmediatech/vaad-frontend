import { z } from "zod"

export const exportPartnersSchema = z
  .object({
    scope: z.enum(["all", "current"]),
    range: z.enum(["all", "last7days", "last30days", "custom"]),
    status: z.enum([
      "all",
      "ACTIVE",
      "PENDING",
      "INCOMPLETE",
      "DECLINED",
      "SUSPENDED",
    ]),
    from: z.string(),
    to: z.string(),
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

export type ExportPartnersValues = z.infer<typeof exportPartnersSchema>
