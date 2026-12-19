"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@vaad/ui/components/collapsible"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { ChevronDownIcon } from "lucide-react"

export function MediaPartnerCampaignReport() {
  return (
    <DashboardSection variant="outlined">
      <div className="px-6">
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="group flex w-full items-center justify-between text-left">
            <h2 className="text-lg font-semibold tracking-tight">
              Media partner campaign report
            </h2>
            <ChevronDownIcon className="size-4 transition-transform group-data-panel-open:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <DashboardSectionContent>
              <div className="py-8 text-center">
                <p className="font-medium">No campaign images yet</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Campaign images will appear here once they are uploaded.
                </p>
              </div>
            </DashboardSectionContent>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </DashboardSection>
  )
}
