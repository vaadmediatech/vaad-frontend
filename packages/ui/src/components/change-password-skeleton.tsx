import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "./dashboard"
import { Separator } from "./separator"
import { Skeleton } from "./skeleton"

/** Loading placeholder for the shared change password settings form. */
export function ChangePasswordSkeleton() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={<Skeleton className="h-6 w-48" />} />
      <DashboardSectionContent>
        <div className="space-y-4">
          <Skeleton className="h-4 w-32" />
          {[0, 1, 2].map((field) => (
            <div key={field} className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
          <Separator className="mt-6" />
          <div className="flex justify-end gap-2 pt-4">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
