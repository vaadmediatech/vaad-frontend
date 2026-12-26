import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { TeamInviteForm } from "@/features/auth/components/team-invite-form"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Accept Admin Invitation",
    description: "Accept your invitation to join VAAD Admin.",
    noIndex: true,
  }),
  referrer: "no-referrer",
}

export default function TeamInvitePage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <TeamInviteForm />
    </Suspense>
  )
}
