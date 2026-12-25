import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { Separator } from "@vaad/ui/components/separator"
import { Skeleton } from "@vaad/ui/components/skeleton"

export function PersonalInformationSkeleton() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={<Skeleton className="h-6 w-52" />} />
      <DashboardSectionContent>
        <div className="space-y-5">
          <div className="size-20 overflow-hidden rounded-full">
            <Skeleton className="size-full" />
          </div>
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            {[0, 1, 2, 3, 4, 5].map((field) => (
              <div key={field} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
            <div className="space-y-2 sm:col-span-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
          <Separator className="mt-6" />
          <div className="flex justify-end gap-2 pt-4">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
