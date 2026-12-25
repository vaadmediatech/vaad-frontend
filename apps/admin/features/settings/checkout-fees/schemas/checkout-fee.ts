import { z } from "zod"

export const checkoutFeeTypeSchema = z.enum(["percentage", "fixed"])
export const checkoutFeePayerSchema = z.enum(["customer", "platform"])
export const apiCheckoutFeeTypeSchema = z.enum(["PERCENTAGE", "FIXED"])
export const apiCheckoutFeePayerSchema = z.enum(["CUSTOMER", "PLATFORM"])

export type CheckoutFeeType = z.infer<typeof checkoutFeeTypeSchema>
export type CheckoutFeePayer = z.infer<typeof checkoutFeePayerSchema>
export type ApiCheckoutFeeType = z.infer<typeof apiCheckoutFeeTypeSchema>
export type ApiCheckoutFeePayer = z.infer<typeof apiCheckoutFeePayerSchema>

const feeTypeToApi = {
  percentage: "PERCENTAGE",
  fixed: "FIXED",
} as const satisfies Record<CheckoutFeeType, ApiCheckoutFeeType>
const payerToApi = {
  customer: "CUSTOMER",
  platform: "PLATFORM",
} as const satisfies Record<CheckoutFeePayer, ApiCheckoutFeePayer>

function invertRecord<Key extends string, Value extends string>(
  record: Record<Key, Value>
): Record<Value, Key> {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => [value, key])
  ) as Record<Value, Key>
}

const feeTypeFromApi = invertRecord(feeTypeToApi)
const payerFromApi = invertRecord(payerToApi)

const apiCheckoutFeePayloadSchema = z.object({
  enabled: z.boolean(),
  feeType: apiCheckoutFeeTypeSchema,
  feeValue: z.number(),
  paidBy: apiCheckoutFeePayerSchema,
  maxFee: z.number().nullable(),
})

export type ApiCheckoutFeeResponse = z.infer<typeof apiCheckoutFeePayloadSchema>

export function checkoutFeeResponseFromApi(data: ApiCheckoutFeeResponse) {
  return {
    enabled: data.enabled,
    feeType: feeTypeFromApi[data.feeType],
    feeValue: data.feeValue,
    payer: payerFromApi[data.paidBy],
    maximumFee: data.maxFee,
  }
}

export const apiCheckoutFeeResponseSchema =
  apiCheckoutFeePayloadSchema.transform(checkoutFeeResponseFromApi)

export const checkoutFeeSchema = z
  .object({
    enabled: z.boolean(),
    feeType: checkoutFeeTypeSchema,
    feeValue: z.coerce.number().finite().min(0, "Enter a non-negative fee."),
    payer: checkoutFeePayerSchema,
    maximumFee: z
      .union([z.number().finite().min(0), z.literal("")])
      .transform((value) => (value === "" ? null : value)),
  })
  .superRefine((values, context) => {
    if (values.feeType === "percentage" && values.feeValue > 100) {
      context.addIssue({
        code: "custom",
        message: "Percentage must be 100 or less.",
        path: ["feeValue"],
      })
    }
  })

export type CheckoutFeeFormValues = z.input<typeof checkoutFeeSchema>
export type ValidCheckoutFeeValues = z.output<typeof checkoutFeeSchema>
export type CheckoutFeeSettings = z.output<typeof apiCheckoutFeeResponseSchema>
export type UpdateCheckoutFeeSettings =
  | { enabled: false }
  | ({ enabled: true } & Omit<CheckoutFeeSettings, "enabled">)

export function checkoutFeeUpdateToApi(input: UpdateCheckoutFeeSettings) {
  if (!input.enabled) return { enabled: false as const }
  return {
    enabled: true as const,
    feeType: feeTypeToApi[input.feeType],
    feeValue: input.feeValue,
    paidBy: payerToApi[input.payer],
    maxFee: input.maximumFee,
  }
}
