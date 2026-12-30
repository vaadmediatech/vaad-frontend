import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  ImageGallery,
  ImageGalleryGrid,
  ImageGalleryViewer,
} from "@vaad/ui/components/image-gallery"

export function BookingBoardAssets({
  photos,
  name,
}: {
  photos: string[]
  name: string
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Uploaded assets" />
      <DashboardSectionContent>
        {photos.length ? (
          <ImageGallery
            images={photos.map((src, index) => ({
              src,
              alt: `${name} photo ${index + 1}`,
            }))}
          >
            <ImageGalleryGrid />
            <ImageGalleryViewer />
          </ImageGallery>
        ) : (
          <p className="text-sm text-muted-foreground">No assets uploaded.</p>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
