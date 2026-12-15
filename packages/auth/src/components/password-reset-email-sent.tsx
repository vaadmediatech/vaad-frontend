"use client"

import { Countdown } from "@vaad/ui/components/countdown"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Logo } from "@vaad/ui/components/logo"
import { useCountdown } from "@vaad/ui/hooks/use-countdown"
import Image from "next/image"

import { authImages } from "../assets/images"

export function PasswordResetEmailSent({
  email,
  pending,
  onResend,
}: {
  email: string
  pending: boolean
  onResend: (onSuccess: () => void) => void
}) {
  const { formattedTime, isComplete, restart } = useCountdown()

  return (
    <div className="w-full max-w-md text-center">
      <Logo className="mx-auto mb-10" />
      <Image
        src={authImages.envelope}
        alt=""
        width={120}
        height={120}
        className="mx-auto mb-10 object-contain"
      />
      <p className="text-sm leading-relaxed" role="status">
        A password reset link has been sent
        <br />
        to <strong className="font-semibold text-primary">{email}</strong>.
        Click the link to continue.
      </p>
      <LoadingButton
        className="mt-8 h-12 w-full"
        pending={pending}
        loadingText="Sending link…"
        disabled={!isComplete}
        onClick={() => onResend(restart)}
      >
        Resend link
      </LoadingButton>
      <Countdown value={formattedTime} className="mt-3 block" />
    </div>
  )
}
