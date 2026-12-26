import { createPageMetadata } from "@vaad/seo"

import { SettingsPage } from "@/features/settings/components/settings-page"

export const metadata = createPageMetadata({
  title: "Settings",
  description: "Manage VAAD Admin preferences and platform configuration.",
})

export default function Page() {
  return <SettingsPage />
}
