import { z } from "zod"

import { checkPhoneNumber } from "../lib/phone-number"
import { passwordConfirmationSchema } from "./password"

export const signUpSchema = passwordConfirmationSchema.safeExtend({
  fullName: z.string().trim().min(1, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phoneNumber: z
    .string()
    .trim()
    .refine(
      checkPhoneNumber,
      "Enter a valid phone number including your country code."
    ),
  termsAndCondition: z
    .boolean()
    .refine(Boolean, "Accept the terms and conditions to continue."),
})

export type SignUpValues = z.infer<typeof signUpSchema>
export type SignUpInput = Omit<SignUpValues, "confirmPassword">
