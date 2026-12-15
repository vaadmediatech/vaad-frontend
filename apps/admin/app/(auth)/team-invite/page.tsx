import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { TeamInviteForm } from "@/features/auth/components/team-invite-form"

export const metadata: Metadata = { referrer: "no-referrer" }

export default function TeamInvitePage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <TeamInviteForm />
    </Suspense>
  )
}
