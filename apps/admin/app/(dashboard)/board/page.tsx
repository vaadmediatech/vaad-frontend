import { IconButton } from "@vaad/ui/components/icon-button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function BoardsPage() {
  return (
    <FeaturePage
      title="Boards"
      description="Manage billboard inventory."
      actions={
        <IconButton
          icon={<PlusIcon />}
          nativeButton={false}
          render={<Link href={adminRoutes.createBoard} />}
        >
          Add board
        </IconButton>
      }
    />
  )
}
