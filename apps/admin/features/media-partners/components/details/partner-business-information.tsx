"use client"

import {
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
import { StatusBadge } from "@vaad/ui/components/status-badge"
import type { ReactNode } from "react"

import type { PartnerContact, PartnerRegistration } from "../../types"
import { PartnerDocuments } from "./partner-documents"

const verificationDefinitions = {
  NOT_SUBMITTED: { label: "Not submitted", tone: "neutral" },
  PENDING: { label: "Pending", tone: "warning" },
  APPROVED: { label: "Verified", tone: "success" },
  REJECTED: { label: "Rejected", tone: "danger" },
} as const

function ContactInformation({
  title,
  contact,
}: {
  title: string
  contact: PartnerContact | null
}) {
  return (
    <div className="min-w-0 space-y-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      <DescriptionList className="sm:grid-cols-1">
        {[
          ["Full name", contact?.fullName],
          ["Phone number", contact?.phoneNumber],
          ["Email address", contact?.email],
          ["Designation", contact?.designation],
        ].map(([label, value]) => (
          <DescriptionListItem key={label}>
            <DescriptionListTerm>{label}</DescriptionListTerm>
            <DescriptionListValue>{value || "—"}</DescriptionListValue>
          </DescriptionListItem>
        ))}
      </DescriptionList>
    </div>
  )
}

export function PartnerBusinessInformation({
  partner,
  applicationActions,
}: {
  partner: PartnerRegistration
  applicationActions?: ReactNode
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Business information" />
      <DashboardSectionContent>
        <div className="space-y-5">
          <DescriptionList className="sm:grid-cols-1">
            <DescriptionListItem>
              <DescriptionListTerm>Business status</DescriptionListTerm>
              <DescriptionListValue>
                <StatusBadge
                  status={partner.verificationStatus}
                  definitions={verificationDefinitions}
                />
              </DescriptionListValue>
            </DescriptionListItem>
            {[
              [
                "Media Partner ID",
                partner.partnerCode ||
                  (partner.nextPartnerCode
                    ? `${partner.nextPartnerCode} · Generated on approval`
                    : "—"),
              ],
              ["Agency name", partner.business.businessName],
              ["Business type", partner.business.businessType],
              ["Business address", partner.business.address],
            ].map(([label, value]) => (
              <DescriptionListItem key={label}>
                <DescriptionListTerm>{label}</DescriptionListTerm>
                <DescriptionListValue>{value || "—"}</DescriptionListValue>
              </DescriptionListItem>
            ))}
          </DescriptionList>
          <div className="grid gap-5 border-t border-border pt-5 xl:grid-cols-2">
            <ContactInformation
              title="Primary contact information"
              contact={partner.contacts.primaryContact}
            />
            <ContactInformation
              title="Secondary contact information"
              contact={partner.contacts.secondaryContact}
            />
          </div>
          <div className="space-y-3 border-t border-border pt-5">
            <h3 className="text-sm font-semibold">Billboard locations</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-4">
              {[
                ...partner.locations.locations,
                ...(partner.locations.otherLocation
                  ? [partner.locations.otherLocation]
                  : []),
              ].map((location) => (
                <span key={location}>{location}</span>
              ))}
              {!partner.locations.locations.length &&
                !partner.locations.otherLocation && <span>—</span>}
            </div>
          </div>
          <PartnerDocuments partner={partner} />
          {applicationActions}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
