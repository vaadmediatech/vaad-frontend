"use client"

import { isImageFile, isPdfFile } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import {
  ImageGallery,
  ImageGalleryGrid,
  ImageGalleryViewer,
} from "@vaad/ui/components/image-gallery"
import { Loading } from "@vaad/ui/components/loading"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { FileTextIcon } from "lucide-react"
import { lazy, Suspense, useState } from "react"

import { usePartnerActions } from "../../hooks/mutations/use-partner-actions"
import { usePartnerReasons } from "../../hooks/queries/use-partner-registration"
import type { PartnerDocument, PartnerDocumentKind } from "../../types"

const PdfViewer = lazy(() =>
  import("@vaad/ui/components/pdf-viewers/fullscreen-viewer").then(
    (module) => ({ default: module.PdfViewer })
  )
)
const definitions = {
  PENDING: { label: "Pending", tone: "warning" },
  APPROVED: { label: "Approved", tone: "success" },
  REJECTED: { label: "Rejected", tone: "danger" },
} as const

export function PartnerDocumentDialog({
  partnerId,
  kind,
  document,
  label,
  canReview,
  open,
  onOpenChange,
}: {
  partnerId: string
  kind: PartnerDocumentKind
  document: PartnerDocument
  label: string
  canReview: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [rejectOpen, setRejectOpen] = useState(false)
  const actions = usePartnerActions(partnerId)
  const reasons = usePartnerReasons(rejectOpen)
  const pdf = isPdfFile(document.name, document.contentType)
  const image = isImageFile(document.contentType)
  async function approve() {
    await actions.review.mutateAsync({ kind, review: { status: "APPROVED" } })
    onOpenChange(false)
  }
  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          size="large"
          variant="form"
          className="h-[min(850px,90dvh)] min-h-0 grid-rows-[auto_minmax(0,1fr)_auto]"
        >
          <DialogHeader>
            <div className="flex items-center gap-2">
              <DialogTitle>{label}</DialogTitle>
              {document.review && (
                <StatusBadge
                  status={document.review.status}
                  definitions={definitions}
                />
              )}
            </div>
            <DialogDescription className="sr-only">
              Preview the partner document and review it when permitted.
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-0 overflow-hidden rounded-lg border border-border">
            {pdf && document.url ? (
              <Suspense fallback={<Loading label="Loading PDF…" />}>
                <PdfViewer url={document.url} />
              </Suspense>
            ) : image && document.url ? (
              <div className="p-3">
                <ImageGallery images={[{ src: document.url, alt: label }]}>
                  <ImageGalleryGrid />
                  <ImageGalleryViewer />
                </ImageGallery>
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3">
                <FileTextIcon />
                <p className="text-sm text-muted-foreground">
                  Preview is unavailable for this file type.
                </p>
                {document.url && (
                  <Button
                    render={
                      <a href={document.url} target="_blank" rel="noreferrer" />
                    }
                    variant="outline"
                  >
                    Open document
                  </Button>
                )}
              </div>
            )}
          </div>
          <DialogFooter>
            {canReview && (
              <>
                <Button
                  variant="destructive"
                  disabled={actions.review.isPending}
                  onClick={() => setRejectOpen(true)}
                >
                  Reject
                </Button>
                <Button
                  disabled={actions.review.isPending}
                  onClick={() => void approve().catch(() => undefined)}
                >
                  Approve
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reason for rejection"
        description={`Reject the ${label} and tell the partner what needs to change.`}
        icon={<FileTextIcon />}
        confirmLabel="Reject document"
        reason={{
          label: "Select reason",
          options: (reasons.data?.documentRejection ?? []).filter(
            (reason) => reason.value !== "OTHER"
          ),
          customLabel: "Other (Specify reason)",
          customReasonValue: "OTHER",
          customPlaceholder: "Explain why this document was rejected",
        }}
        onConfirm={async ({ reasonValue, note }) => {
          if (!reasonValue || reasons.isPending || reasons.isError)
            throw new Error("Reasons unavailable")
          await actions.review.mutateAsync({
            kind,
            review: { status: "REJECTED", reason: reasonValue, note },
          })
          onOpenChange(false)
        }}
      />
    </>
  )
}
