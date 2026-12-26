import {
  Attachment,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@vaad/ui/components/attachment"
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
import { FileTypeIcon } from "@vaad/ui/components/file-type-icon"

import { adminRoutes } from "@/constants/navigation"

import type { ServiceRequest, ServiceRequestDocument } from "../types"
import { MockDocumentDownloadButton } from "./mock-document-download-button"

export function ServiceRequestDetailsPage({
  request,
}: {
  request: ServiceRequest
}) {
  return (
    <>
      <DashboardPageHeader title="Details" backHref={adminRoutes.services} />
      <div className="flex min-w-0 flex-col gap-3">
        <InformationSection
          title="Contact Details"
          fields={[
            ["Name", request.contact.name],
            ["Phone/Whatsapp", request.contact.phone],
            ["Company", request.contact.company],
            ["Email address", request.contact.email],
          ]}
        />
        <InformationSection
          title="Service Information"
          fields={request.serviceInformation.map(
            ({ label, value }) => [label, value] as [string, string]
          )}
        />
        {request.documents && request.documents.length > 0 && (
          <UploadedDocuments documents={request.documents} />
        )}
      </div>
    </>
  )
}

function InformationSection({
  title,
  fields,
}: {
  title: string
  fields: [string, string][]
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={title} />
      <DashboardSectionContent>
        <DescriptionList className="sm:grid-cols-1">
          {fields.map(([label, value]) => (
            <DescriptionListItem key={label}>
              <DescriptionListTerm>{label}</DescriptionListTerm>
              <DescriptionListValue>{value || "—"}</DescriptionListValue>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </DashboardSectionContent>
    </DashboardSection>
  )
}

function UploadedDocuments({
  documents,
}: {
  documents: ServiceRequestDocument[]
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Uploaded Documents" />
      <DashboardSectionContent>
        <div className="space-y-4">
          {documents.map((document) => (
            <div key={document.label} className="space-y-2">
              <p className="text-sm font-medium">{document.label}</p>
              <Attachment size="lg" className="w-full flex-nowrap sm:max-w-xl">
                <AttachmentMedia>
                  <FileTypeIcon
                    name={document.fileName}
                    contentType="application/pdf"
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{document.fileName}</AttachmentTitle>
                  <AttachmentDescription>
                    {document.size} · Uploaded on {document.uploadedAt}
                  </AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <MockDocumentDownloadButton fileName={document.fileName} />
                </AttachmentActions>
              </Attachment>
            </div>
          ))}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
