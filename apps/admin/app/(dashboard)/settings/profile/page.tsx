import { createPageMetadata } from "@vaad/seo"

import { AdminProfilePage } from "@/features/settings/profile/components/admin-profile-page"

export const metadata = createPageMetadata({
  title: "My Profile",
  description: "Manage your VAAD Admin profile and account details.",
})

export default function Page() {
  return <AdminProfilePage />
}
