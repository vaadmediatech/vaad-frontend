import { createPageMetadata } from "@vaad/seo"

import { ProfileSettingsPage } from "@/features/dashboard/profile/components/profile-settings-page"

export const metadata = createPageMetadata({
  title: "Profile Settings",
  description: "Manage your VAAD+ account profile and contact details.",
  noIndex: true,
})

export default function Page() {
  return <ProfileSettingsPage />
}
