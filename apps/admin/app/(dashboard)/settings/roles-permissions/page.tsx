import { createPageMetadata } from "@vaad/seo"

import { RolesTeamPage } from "@/features/settings/components/roles-team-page"

export const metadata = createPageMetadata({
  title: "Roles & Permissions",
  description: "Manage team roles and access permissions in VAAD Admin.",
})

export default function Page() {
  return <RolesTeamPage />
}
