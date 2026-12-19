"use client"

import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { adminRoutes } from "@/constants/navigation"

import { useMediaPartner } from "../hooks/queries/use-media-partner"

export function MediaPartnerDetails({ code }: { code: string }) {
  const query = useMediaPartner(code)
  const partner = query.data
  return (
    <>
      <DashboardPageHeader
        title="Media partner details"
        backHref={adminRoutes.mediaPartners}
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading media partner…"
        />
      ) : query.isError ? (
        <SectionError onRetry={() => void query.refetch()} />
      ) : (
        partner && (
          <DashboardSection variant="outlined">
            <DashboardSectionHeader title="Partner information" />
            <DashboardSectionContent>
              <DescriptionList>
                {[
                  ["Partner ID", partner.partnerId],
                  ["Business name", partner.businessName],
                  ["Full name", partner.fullName],
                  ["Email", partner.email],
                  ["Address", partner.address],
                  ["City", partner.city],
                  ["State", partner.state],
                  ["Country", partner.country],
                  ["Status", partner.status],
                  ["Verification status", partner.verificationStatus],
                ].map(([label, value]) => (
                  <DescriptionListItem key={label}>
                    <DescriptionListTerm>{label}</DescriptionListTerm>
                    <DescriptionListValue>{value || "—"}</DescriptionListValue>
                  </DescriptionListItem>
                ))}
              </DescriptionList>
            </DashboardSectionContent>
          </DashboardSection>
        )
      )}
    </>
  )
}
