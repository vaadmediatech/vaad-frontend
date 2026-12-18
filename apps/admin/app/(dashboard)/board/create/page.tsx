import { FeaturePage } from "@/components/dashboard/feature-page"
import { adminRoutes } from "@/constants/navigation"

export default function CreateBoardPage() {
  return (
    <FeaturePage
      title="Add board"
      description="Create a new billboard."
      backHref={adminRoutes.boards}
    />
  )
}
