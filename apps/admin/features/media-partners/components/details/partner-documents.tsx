"use client"

import { formatDate, formatFileSize, isImageFile } from "@vaad/lib"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@vaad/ui/components/attachment"
import { Button } from "@vaad/ui/components/button"
import { FileTypeIcon } from "@vaad/ui/components/file-type-icon"
import {
  ImageGallery,
  ImageGalleryViewer,
  useImageGallery,
} from "@vaad/ui/components/image-gallery"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { ViewButton } from "@vaad/ui/components/view-button"
import { useState } from "react"

import type {
  PartnerDocument,
  PartnerDocumentKind,
  PartnerRegistration,
} from "../../types"
import { PartnerDocumentDialog } from "./partner-document-dialog"

const definitions = {
  PENDING: { label: "Pending", tone: "warning" },
  APPROVED: { label: "Approved", tone: "success" },
  REJECTED: { label: "Rejected", tone: "danger" },
} as const

const kinds = [
  ["cacCertificate", "CAC_CERTIFICATE", "CAC Certificate"],
  ["vatCertificate", "VAT_CERTIFICATE", "VAT Registration Certificate"],
  ["ssaaLicense", "SSAA_LICENSE", "SSAA License"],
] as const

export function PartnerDocuments({
  partner,
}: {
  partner: PartnerRegistration
}) {
  const [selected, setSelected] = useState<{
    kind: PartnerDocumentKind
    document: PartnerDocument
    label: string
  } | null>(null)
  const reviewable =
    partner.canReviewDocuments && partner.verificationStatus === "PENDING"
  return (
    <div className="space-y-4 border-t border-border pt-5">
      <h3 className="font-semibold">Business documents</h3>
      {kinds.map(([key, kind, label]) => {
        const document = partner.business.documents[key]
        if (!document)
          return (
            <div key={kind} className="text-sm text-muted-foreground">
              {label} · Not uploaded
            </div>
          )
        return (
          <div key={kind} className="space-y-2">
            <h4 className="text-sm font-medium">{document.label || label}</h4>
            <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,36rem)_auto]">
              <div className="@container max-w-xl min-w-0">
                <Attachment
                  size="lg"
                  className="grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center @min-[480px]:grid-cols-[2.5rem_minmax(0,1fr)_auto_auto]"
                >
                  <AttachmentMedia className="col-start-1 row-start-1">
                    <FileTypeIcon
                      name={document.name}
                      contentType={document.contentType}
                    />
                  </AttachmentMedia>
                  <AttachmentContent className="col-start-2 row-start-1">
                    <AttachmentTitle>{document.name}</AttachmentTitle>
                    <AttachmentDescription>
                      {[
                        document.size != null
                          ? formatFileSize(document.size)
                          : null,
                        document.uploadedAt
                          ? `Uploaded ${formatDate(document.uploadedAt)}`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </AttachmentDescription>
                  </AttachmentContent>
                  {document.review && (
                    <div className="col-start-2 row-start-2 justify-self-start @min-[480px]:col-start-3 @min-[480px]:row-start-1">
                      <StatusBadge
                        status={document.review.status}
                        definitions={definitions}
                        size="sm"
                      />
                    </div>
                  )}
                  <div className="col-start-3 row-span-2 row-start-1 @min-[480px]:col-start-4 @min-[480px]:row-span-1">
                    {isImageFile(document.contentType) && document.url ? (
                      <ImageGallery
                        images={[{ src: document.url, alt: label }]}
                      >
                        <GalleryAttachmentTrigger label={label} />
                        <ImageGalleryViewer />
                      </ImageGallery>
                    ) : (
                      <ViewButton
                        data-slot="attachment-action"
                        aria-label={`Preview ${label}`}
                        onClick={() => setSelected({ kind, document, label })}
                      />
                    )}
                  </div>
                </Attachment>
              </div>
              {reviewable && (
                <Button
                  variant="link"
                  size="sm"
                  className="justify-self-start"
                  onClick={() => setSelected({ kind, document, label })}
                >
                  Review
                </Button>
              )}
            </div>
            {document.review?.status === "REJECTED" &&
              document.review.message && (
                <p className="max-w-prose text-sm text-destructive">
                  {document.review.message}
                </p>
              )}
          </div>
        )
      })}
      {selected && (
        <PartnerDocumentDialog
          partnerId={partner.partnerId}
          kind={selected.kind}
          document={selected.document}
          label={selected.label}
          canReview={reviewable}
          open
          onOpenChange={(open) => !open && setSelected(null)}
        />
      )}
    </div>
  )
}

function GalleryAttachmentTrigger({ label }: { label: string }) {
  const { openImage } = useImageGallery()
  return (
    <ViewButton
      data-slot="attachment-action"
      aria-label={`Preview ${label}`}
      onClick={() => openImage(0)}
    />
  )
}
