import { createPageMetadata } from "@vaad/seo"

import { HelpSupportPage } from "@/features/dashboard/components/help-support-page"

export const metadata = createPageMetadata({
  title: "Help & Support",
  description: "Contact the VAAD+ support team for help with your account.",
  noIndex: true,
})

export default function Page() {
  return <HelpSupportPage />
}
