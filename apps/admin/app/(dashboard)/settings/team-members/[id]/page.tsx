import { createPageMetadata } from "@vaad/seo"

import { TeamMemberDetailsPage } from "@/features/settings/components/team-member-details-page"

export const metadata = createPageMetadata({
  title: "Team Member Details",
  description: "Review team member access and account information.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <TeamMemberDetailsPage id={id} />
}
