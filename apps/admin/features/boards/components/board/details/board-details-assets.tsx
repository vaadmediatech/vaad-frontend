"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { Dialog, DialogContent, DialogTitle } from "@vaad/ui/components/dialog"
import {
  ImageGallery,
  ImageGalleryGrid,
  ImageGalleryViewer,
} from "@vaad/ui/components/image-gallery"
import { Loading } from "@vaad/ui/components/loading"
import { EyeIcon, FileTextIcon } from "lucide-react"
import { lazy, Suspense, useState } from "react"

const FullscreenPdfViewer = lazy(() =>
  import("@vaad/ui/components/pdf-viewers/fullscreen-viewer").then(
    (module) => ({
      default: module.FullscreenViewer,
    })
  )
)

function isPdf(url: string) {
  return /\.pdf(?:[?#]|$)/i.test(url)
}

export function BoardDetailsAssets({
  photos,
  name,
}: {
  photos: string[]
  name: string
}) {
  const [previewPdf, setPreviewPdf] = useState<string | null>(null)
  const images = photos.filter((url) => !isPdf(url))
  const documents = photos.filter(isPdf)

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Uploaded Assets" />
      <DashboardSectionContent>
        <div className="space-y-3">
          {images.length > 0 && (
            <ImageGallery
              images={images.map((src, index) => ({
                src,
                alt: `${name} asset ${index + 1}`,
              }))}
            >
              <ImageGalleryGrid />
              <ImageGalleryViewer />
            </ImageGallery>
          )}
          {documents.map((url, index) => (
            <Button
              key={url}
              variant="outline"
              size="sm"
              onClick={() => setPreviewPdf(url)}
            >
              <FileTextIcon /> Document {index + 1} <EyeIcon />
            </Button>
          ))}
          {!photos.length && (
            <p className="text-sm text-muted-foreground">No assets uploaded.</p>
          )}
        </div>
      </DashboardSectionContent>
      <Dialog
        open={!!previewPdf}
        onOpenChange={(open) => !open && setPreviewPdf(null)}
      >
        {previewPdf && (
          <DialogContent className="max-w-none">
            <DialogTitle className="sr-only">PDF preview</DialogTitle>
            <Suspense fallback={<Loading label="Loading PDF…" />}>
              <FullscreenPdfViewer
                url={previewPdf}
                onClose={() => setPreviewPdf(null)}
              />
            </Suspense>
          </DialogContent>
        )}
      </Dialog>
    </DashboardSection>
  )
}
