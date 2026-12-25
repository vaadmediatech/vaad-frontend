import { z } from "zod"

export const checkoutFeeSchema = z
  .object({
    enabled: z.boolean(),
    feeType: z.enum(["percentage", "fixed"]),
    feeValue: z.coerce.number().finite().min(0, "Enter a non-negative fee."),
    payer: z.enum(["customer", "platform"]),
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
