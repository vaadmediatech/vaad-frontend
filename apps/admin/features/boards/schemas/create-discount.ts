import { z } from "zod"

export const discountTargetSchema = z.object({
  mediaType: z.string().min(1),
  productType: z.string().min(1),
})

export const createDiscountSchema = z
  .object({
    name: z.string().trim().min(1, "Enter a discount name.").max(100),
    duration: z.object({ from: z.date().optional(), to: z.date().optional() }),
    type: z.enum(["PERCENTAGE", "FIXED"]),
    value: z.number().min(1, "Enter a value of at least 1."),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    appliesToAllBoards: z.boolean(),
    targets: z.array(discountTargetSchema),
  })
  .superRefine((values, context) => {
    if (
      !values.duration.from ||
      !values.duration.to ||
      values.duration.to < values.duration.from
    ) {
      context.addIssue({
        code: "custom",
        path: ["duration"],
        message: "Select a valid date range.",
      })
    }
    if (values.type === "PERCENTAGE" && values.value > 100) {
      context.addIssue({
        code: "custom",
        path: ["value"],
        message: "Percentage cannot exceed 100.",
      })
    }
  })

export type CreateDiscountValues = z.infer<typeof createDiscountSchema>
export type DiscountType = CreateDiscountValues["type"]
export type DiscountStatus = CreateDiscountValues["status"]

export function emptyDiscountValues(): CreateDiscountValues {
  return {
    name: "",
    duration: {},
    type: "PERCENTAGE",
    value: 0,
    status: "ACTIVE",
    appliesToAllBoards: false,
    targets: [],
  }
}

export function toCreateDiscountPayload(
  values: CreateDiscountValues,
  fromBoard: boolean
) {
  if (!values.duration.from || !values.duration.to)
    throw new Error("Select a date range.")
  const start = new Date(values.duration.from)
  const end = new Date(values.duration.to)
  start.setHours(0, 0, 0, 0)
  end.setHours(23, 59, 59, 999)
  return {
    name: values.name,
    type: values.type,
    value: values.value,
    status: values.status,
    startsAt: start.toISOString(),
    endsAt: end.toISOString(),
    appliesToAllBoards: fromBoard ? false : values.appliesToAllBoards,
    ...(!fromBoard && !values.appliesToAllBoards
      ? { targets: values.targets }
      : {}),
  }
}
