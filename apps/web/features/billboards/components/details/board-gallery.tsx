"use client"

import {
  ImageGallery,
  ImageGalleryThumbnail,
  ImageGalleryViewer,
} from "@vaad/ui/components/image-gallery"

export function BoardGallery({
  photos,
  title,
}: {
  photos: string[]
  title: string
}) {
  if (!photos.length) {
    return (
      <div className="flex aspect-[0.9] items-center justify-center rounded-lg bg-muted text-muted-foreground">
        No photos available
      </div>
    )
  }

  return (
    <ImageGallery
      className="contents"
      images={photos.map((src, index) => ({
        src,
        alt: `${title} photo ${index + 1}`,
      }))}
    >
      <ImageGalleryThumbnail
        index={0}
        className="aspect-[0.9] lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:h-full lg:min-h-96"
      />
      {photos.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:gap-3 lg:col-start-1 lg:row-start-2">
          {photos.slice(1, 5).map((photo, index) => (
            <ImageGalleryThumbnail
              key={`${photo}-${index}`}
              index={index + 1}
              remaining={index === 3 ? Math.max(0, photos.length - 5) : 0}
              className={"aspect-[1.25]"}
            />
          ))}
        </div>
      )}
      <ImageGalleryViewer />
    </ImageGallery>
  )
}
