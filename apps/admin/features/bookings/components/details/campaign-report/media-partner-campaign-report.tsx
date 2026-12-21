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

import type { CampaignReportImage } from "@/features/bookings/types"

import { CampaignImages } from "./campaign-images"

export function MediaPartnerCampaignReport({
  images,
}: {
  images: CampaignReportImage[]
}) {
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
              <CampaignImages images={images} />
            </DashboardSectionContent>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </DashboardSection>
  )
}
