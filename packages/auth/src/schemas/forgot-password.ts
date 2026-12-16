import { loginSchema } from "./login"

export const forgotPasswordSchema = loginSchema.pick({ email: true })
