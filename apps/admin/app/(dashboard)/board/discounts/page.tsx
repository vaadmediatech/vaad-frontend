import { IconButton } from "@vaad/ui/components/icon-button"
import { PlusIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"

import { FeaturePage } from "@/components/dashboard/feature-page"

export default function Page() {
  return (
    <FeaturePage
      title="Discounts"
      description="Manage board discounts."
      actions={
        <IconButton
          icon={<PlusIcon />}
          nativeButton={false}
          render={<Link href={"/board/discounts/create" as Route} />}
        >
          Add discount
        </IconButton>
      }
    />
  )
}
