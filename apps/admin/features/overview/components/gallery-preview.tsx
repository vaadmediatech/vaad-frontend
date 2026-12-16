"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import {
  type GalleryImage,
  ImageGallery,
} from "@vaad/ui/components/image-gallery"
import { useState } from "react"

const images: GalleryImage[] = [
  {
    src: "/gallery-demo/1.jpg",
    alt: "Office meeting area",
    caption: "Office meeting area",
  },
  {
    src: "/gallery-demo/2.jpg",
    alt: "Modern building exterior",
    caption: "Modern building exterior",
  },
  {
    src: "/gallery-demo/3.jpg",
    alt: "Shared workspace",
    caption: "Shared workspace",
  },
  {
    src: "/gallery-demo/4.jpg",
    alt: "Office interior",
    caption: "Office interior",
  },
  {
    src: "/gallery-demo/5.jpg",
    alt: "Workspace seating",
    caption: "Workspace seating",
  },
]

export function GalleryPreview() {
  const [count, setCount] = useState(5)
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="Uploaded Assets"
        action={
          <div className="flex flex-wrap gap-1" aria-label="Demo image count">
            {[1, 2, 3, 4, 5].map((number) => (
              <Button
                key={number}
                size="sm"
                variant={count === number ? "default" : "outline"}
                aria-pressed={count === number}
                onClick={() => setCount(number)}
              >
                {number}
              </Button>
            ))}
          </div>
        }
      />
      <DashboardSectionContent>
        <ImageGallery images={images.slice(0, count)} />
      </DashboardSectionContent>
    </DashboardSection>
  )
}
