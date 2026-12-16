import { DashboardPageHeader } from "@vaad/ui/components/dashboard-page-header"
import { notFound } from "next/navigation"

import { adminNavigation } from "@/constants/navigation"

// Shell preview routes share navigation labels until their feature pages are implemented.
export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ section: string[] }>
}) {
  const { section } = await params
  const pathname = `/${section.join("/")}`
  const current = [...adminNavigation.main, ...adminNavigation.footer]
    .map((item) =>
      "children" in item
        ? item.children.find((link) => link.href === pathname)
        : item.href === pathname
          ? item
          : undefined
    )
    .find((item) => item !== undefined)
  if (!current) notFound()
  return <DashboardPageHeader title={current.title} />
}
