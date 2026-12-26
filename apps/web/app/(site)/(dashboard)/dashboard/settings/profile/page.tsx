import { createPageMetadata } from "@vaad/seo"

import { AccountScreen } from "@/features/dashboard/components/dashboard-screen"

export const metadata = createPageMetadata({
  title: "Profile Settings",
  description: "Manage your VAAD+ account profile and contact details.",
  noIndex: true,
})

export default function Page() {
  return <AccountScreen />
}
