"use client"

import { NewPasswordForm } from "@vaad/auth/client"
import { parseAsString, useQueryState } from "nuqs"

import { teamInviteSchema, type TeamInviteValues } from "../schemas/team-invite"

export type TeamInviteFormProps = {
  onAccept?: (input: Omit<TeamInviteValues, "confirmPassword">) => void
  pending?: boolean
}

export function TeamInviteForm({
  onAccept,
  pending = false,
}: TeamInviteFormProps) {
  const [token] = useQueryState("token", parseAsString)

  return (
    <NewPasswordForm
      pending={pending}
      disabled={!token || !onAccept}
      onSubmit={(password) => {
        if (!onAccept) return
        const input = teamInviteSchema.parse({
          token,
          password,
          confirmPassword: password,
        })
        onAccept({ token: input.token, password: input.password })
      }}
    />
  )
}
