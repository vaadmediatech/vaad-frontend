import { checkPhoneNumber } from "@vaad/auth/schemas"
import { z } from "zod"

export const editCustomerSchema = z
  .object({
    firstName: z.string().trim().min(1, "Enter a first name."),
    surname: z.string().trim().min(1, "Enter a surname.").max(120),
    phoneNumber: z
      .string()
      .trim()
      .refine(
        checkPhoneNumber,
        "Enter a valid phone number including your country code."
      ),
  })
  .refine((values) => (values.firstName + " " + values.surname).length <= 120, {
    path: ["surname"],
    message: "The full name must be 120 characters or fewer.",
  })

export type EditCustomerValues = z.infer<typeof editCustomerSchema>
