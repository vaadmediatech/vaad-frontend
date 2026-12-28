"use client"

import { useFileDownload } from "@vaad/hooks"
import { formatDate } from "@vaad/lib"
import {
  Attachment,
  AttachmentAction,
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
import { toast } from "@vaad/ui/components/notify"
import { SectionError } from "@vaad/ui/components/section-error"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { DownloadIcon } from "lucide-react"

import { adminRoutes } from "@/constants/navigation"

import { useServiceRequestDetails } from "../hooks/queries/use-service-requests"
import type { ServiceRequestDetails } from "../types"

export function ServiceRequestDetailsPage({ id }: { id: string }) {
  const query = useServiceRequestDetails(id)

  if (query.isPending) {
    return (
      <>
        <DashboardPageHeader title="Details" backHref={adminRoutes.services} />
        <div
          className="flex min-w-0 flex-col gap-3"
          role="status"
          aria-label="Loading service request details"
        >
          <InformationSectionSkeleton title="Contact Details" />
          <InformationSectionSkeleton title="Service Information" />
        </div>
      </>
    )
  }
  if (query.isError || !query.data) {
    return (
      <>
        <DashboardPageHeader title="Details" backHref={adminRoutes.services} />
        <SectionError onRetry={() => void query.refetch()} />
      </>
    )
  }

  const request = query.data
  const fields = getServiceFields(request)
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
            ["Service type", request.serviceTypeLabel],
            ["Date submitted", formatDate(request.date)],
          ]}
        />
        <InformationSection title="Service Information" fields={fields} />
        {request.documents.length > 0 && (
          <UploadedDocuments documents={request.documents} />
        )}
      </div>
    </>
  )
}

function InformationSectionSkeleton({ title }: { title: string }) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={title} />
      <DashboardSectionContent>
        <DescriptionList className="sm:grid-cols-1">
          {Array.from({ length: 6 }, (_, index) => (
            <DescriptionListItem key={index}>
              <DescriptionListTerm>
                <Skeleton className="h-4 w-24" />
              </DescriptionListTerm>
              <DescriptionListValue>
                <Skeleton className="h-4 w-40 max-w-full" />
              </DescriptionListValue>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </DashboardSectionContent>
    </DashboardSection>
  )
}

function getServiceFields(
  request: ServiceRequestDetails
): [string, string | null][] {
  if (request.arcon) {
    return [
      ["Company name", request.arcon.companyName],
      ["Company address", request.arcon.companyAddress],
      ["Applicant type", request.arcon.applicantType],
      ["Brand name", request.arcon.brandName],
      ["Campaign title", request.arcon.campaignTitle],
      ["Proposed start date", request.arcon.proposedStartDate],
      ["Advertising medium", request.arcon.advertisingMedium],
      [
        "ARCON renewal",
        request.arcon.arconRenewal === null
          ? null
          : request.arcon.arconRenewal
            ? "Yes"
            : "No",
      ],
      ["Campaign start date", request.arcon.campaignStartDate],
      ["Campaign end date", request.arcon.campaignEndDate],
    ]
  }
  if (!request.quote) return []
  return [
    ["Brand/company name", request.quote.brandName],
    ["Company address", request.quote.companyAddress],
    ["Campaign objective", request.quote.campaignObjective],
    ["Campaign budget", request.quote.campaignBudget],
    ["Campaign timing", request.quote.campaignTiming],
    ["Desired consumer action", request.quote.desiredConsumerAction],
    ["Location/scope", request.quote.location],
    ["Target audience", request.quote.targetAudience],
    ["Commencement date", request.quote.commencementDate],
    ["Deliverables/KPIs", request.quote.deliverables],
    ["Campaign duration", request.quote.campaignDuration],
    ["Media type", request.quote.mediaType],
    ["Campaign details", request.quote.campaignDetails],
  ]
}

function InformationSection({
  title,
  fields,
}: {
  title: string
  fields: [string, string | null][]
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
  documents: ServiceRequestDetails["documents"]
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Uploaded Documents" />
      <DashboardSectionContent>
        <div className="space-y-4">
          {documents.map((document) => (
            <div key={document.key} className="space-y-2">
              <p className="text-sm font-medium">{document.label}</p>
              <Attachment size="lg" className="w-full flex-nowrap sm:max-w-xl">
                <AttachmentMedia>
                  <FileTypeIcon
                    name={document.name}
                    contentType={document.contentType}
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{document.name}</AttachmentTitle>
                  <AttachmentDescription>
                    {formatBytes(document.size)} · Uploaded on{" "}
                    {formatDate(document.uploadedAt)}
                  </AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <DownloadServiceDocument document={document} />
                </AttachmentActions>
              </Attachment>
            </div>
          ))}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}

function DownloadServiceDocument({
  document,
}: {
  document: ServiceRequestDetails["documents"][number]
}) {
  const { download, isDownloading } = useFileDownload()

  async function handleDownload() {
    try {
      await download(document.url, document.name)
    } catch {
      toast.error(`Could not download ${document.name}. Please try again.`)
    }
  }

  return (
    <AttachmentAction
      size="icon-sm"
      disabled={isDownloading}
      aria-label={`Download ${document.name}`}
      title={`Download ${document.name}`}
      onClick={() => void handleDownload()}
    >
      <DownloadIcon />
    </AttachmentAction>
  )
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
