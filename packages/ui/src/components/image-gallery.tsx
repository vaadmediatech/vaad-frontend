"use client"

import { cn } from "cn"
import { DownloadIcon, ExpandIcon, Trash2Icon } from "lucide-react"
import * as React from "react"

import { Button } from "./button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "./carousel"
import { ConfirmDialog } from "./confirm-dialog"
import { Dialog, DialogContent, DialogTitle } from "./dialog"
import { ShimmerImage } from "./image"

export type GalleryImage = {
  src: string
  alt: string
  caption?: string
  deletable?: boolean
}

type GalleryContextValue = {
  images: GalleryImage[]
  selectedIndex: number
  openImage: (index: number) => void
  open: boolean
  setOpen: (open: boolean) => void
  onDelete?: (index: number) => Promise<void>
  onDownload?: (index: number) => Promise<void>
}

const GalleryContext = React.createContext<GalleryContextValue | null>(null)
const GalleryItemContext = React.createContext<number | null>(null)

export function useImageGallery() {
  const context = React.useContext(GalleryContext)
  if (!context)
    throw new Error("useImageGallery must be used inside ImageGallery")
  return context
}

export type ImageGalleryProps = React.ComponentProps<"div"> & {
  images: GalleryImage[]
  onDelete?: (index: number) => Promise<void>
  onDownload?: (index: number) => Promise<void>
}

/** Composes a responsive image grid with a keyboard-accessible carousel viewer. */
export function ImageGallery({
  images,
  onDelete,
  onDownload,
  children,
  className,
  ...props
}: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [open, setOpen] = React.useState(false)

  function openImage(index: number) {
    if (index < 0 || index >= images.length) return
    setSelectedIndex(index)
    setOpen(true)
  }

  return (
    <GalleryContext.Provider
      value={{
        images,
        selectedIndex,
        openImage,
        open,
        setOpen,
        onDelete,
        onDownload,
      }}
    >
      <div className={cn("min-w-0", className)} {...props}>
        {children ?? (
          <>
            <ImageGalleryGrid />
            <ImageGalleryViewer />
          </>
        )}
      </div>
    </GalleryContext.Provider>
  )
}

export function ImageGalleryGrid({
  className,
  itemAction,
  ...props
}: React.ComponentProps<"div"> & {
  itemAction?: React.ReactNode
}) {
  const { images } = useImageGallery()
  if (!images.length) return null

  const secondaryCount = Math.min(images.length - 1, 4)
  return (
    <div
      className={cn(
        "grid gap-2 rounded-xl border border-(--color-divider) bg-muted/30 p-2",
        images.length === 2 && "grid-cols-2",
        className
      )}
      {...props}
    >
      <ImageGalleryThumbnail
        index={0}
        action={itemAction}
        className={images.length === 2 ? "aspect-video" : "aspect-[3.1/1]"}
      />
      {secondaryCount > 0 && (
        <div
          className={cn(
            "grid gap-2",
            images.length === 2 && "contents",
            secondaryCount === 2 && "grid-cols-2",
            secondaryCount === 3 && "grid-cols-3",
            secondaryCount === 4 && "grid-cols-4"
          )}
        >
          {images.slice(1, 5).map((image, offset) => (
            <ImageGalleryThumbnail
              key={`${image.src}-${offset}`}
              index={offset + 1}
              action={itemAction}
              className={
                images.length === 2 ? "aspect-video" : "aspect-[3.1/1]"
              }
              remaining={offset === 3 ? Math.max(0, images.length - 5) : 0}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export type ImageGalleryThumbnailProps = React.ComponentProps<"button"> & {
  index: number
  remaining?: number
  action?: React.ReactNode
  actionPosition?: "top-right" | "bottom-right"
  actionVisibility?: "hover" | "always"
}

export function ImageGalleryThumbnail({
  index,
  remaining = 0,
  action,
  actionPosition = "top-right",
  actionVisibility = "hover",
  className,
  ...props
}: ImageGalleryThumbnailProps) {
  const { images, openImage } = useImageGallery()
  const image = images[index]
  if (!image) return null
  const thumbnail = (
    <button
      type="button"
      aria-label={`Preview image ${index + 1} of ${images.length}: ${image.alt}`}
      className={cn(
        "group/gallery-thumbnail @container relative block w-full min-w-0 overflow-hidden rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      onClick={() => openImage(index)}
      {...props}
    >
      <ShimmerImage src={image.src} alt={image.alt} className="size-full" />
      {remaining > 0 && (
        <span className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 text-lg font-semibold text-white">
          +{remaining}
        </span>
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity duration-200 group-focus-within/gallery-item:opacity-100 group-hover/gallery-item:opacity-100 group-hover/gallery-thumbnail:opacity-100 group-focus-visible/gallery-thumbnail:opacity-100 motion-reduce:transition-none"
      >
        <span className="flex items-center gap-2 rounded-lg bg-black/35 px-3 py-2 text-sm font-medium">
          <ExpandIcon className="size-4 shrink-0" />
          <span className="hidden @min-[160px]:inline">Preview</span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 z-10 rounded-md bg-black/50 p-1.5 text-white [@media(hover:hover)]:hidden"
      >
        <ExpandIcon className="size-3.5" />
      </span>
    </button>
  )
  if (!action) return thumbnail
  return (
    <div className="group/gallery-item @container relative min-w-0">
      {thumbnail}
      <div
        className={cn(
          "absolute right-[clamp(0.25rem,1cqw,0.75rem)] z-30 transition-opacity [&_button]:size-[clamp(1.5rem,5cqw,2rem)]! [&_button]:p-0! [&_button_svg]:size-[clamp(0.75rem,2.5cqw,1rem)]!",
          actionVisibility === "always"
            ? "opacity-100"
            : "opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within/gallery-item:opacity-100 [@media(hover:hover)]:group-hover/gallery-item:opacity-100",
          actionPosition === "bottom-right"
            ? "bottom-[clamp(0.25rem,1cqw,0.75rem)]"
            : "top-[clamp(0.25rem,1cqw,0.75rem)]"
        )}
      >
        <GalleryItemContext.Provider value={index}>
          {action}
        </GalleryItemContext.Provider>
      </div>
    </div>
  )
}

export function ImageGalleryViewer({
  itemAction,
}: {
  itemAction?: React.ReactNode
}) {
  const { selectedIndex, open, setOpen } = useImageGallery()
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {open && (
        <DialogContent className="w-[min(92vw,97.5vh,56rem)] max-w-none gap-2 p-3 sm:max-w-none">
          <DialogTitle className="flex min-h-8 items-center pr-9 text-sm font-medium">
            Image preview
          </DialogTitle>
          <Carousel
            key={selectedIndex}
            opts={{ startIndex: selectedIndex, loop: false }}
          >
            <GallerySlides itemAction={itemAction} />
          </Carousel>
        </DialogContent>
      )}
    </Dialog>
  )
}

function GallerySlides({ itemAction }: { itemAction?: React.ReactNode }) {
  const { images, selectedIndex } = useImageGallery()
  const { api } = useCarousel()
  const [current, setCurrent] = React.useState(selectedIndex)

  React.useEffect(() => {
    if (!api) return
    const sync = () => setCurrent(api.selectedScrollSnap())
    sync()
    api.on("select", sync)
    api.on("reInit", sync)
    return () => {
      api.off("select", sync)
      api.off("reInit", sync)
    }
  }, [api])

  return (
    <>
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={`${image.src}-${index}`}>
            <ShimmerImage
              src={image.src}
              alt={image.alt}
              objectFit="contain"
              loading="eager"
              className="aspect-[3/2] max-h-[65vh] w-full rounded-lg bg-muted/30"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-2 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {current + 1} / {images.length}
          {images[current]?.caption && ` · ${images[current].caption}`}
        </p>
        <div className="flex items-center gap-2">
          <GalleryItemContext.Provider value={current}>
            {itemAction}
          </GalleryItemContext.Provider>
          {images.length > 1 && (
            <>
              <CarouselPrevious className="static my-0" />
              <CarouselNext className="static my-0" />
            </>
          )}
        </div>
      </div>
    </>
  )
}

/** Deletes the image belonging to the current gallery item. */
export function ImageGalleryDelete({
  className,
  size = "icon-xs",
  variant = "overlay",
}: Pick<
  React.ComponentProps<typeof Button>,
  "className" | "size" | "variant"
>) {
  const { images, onDelete, setOpen } = useImageGallery()
  const index = React.useContext(GalleryItemContext)
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  if (index === null || !onDelete || !images[index]?.deletable) return null
  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        aria-label={`Delete image ${index + 1}`}
        onClick={() => setConfirmOpen(true)}
      >
        <Trash2Icon />
      </Button>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete image"
        description="This image will be removed from the gallery."
        confirmLabel="Delete image"
        icon={<Trash2Icon />}
        onConfirm={async () => {
          await onDelete(index)
          setOpen(false)
        }}
      />
    </>
  )
}

/** Downloads the image belonging to the current gallery item. */
export function ImageGalleryDownload({
  className,
  size = "icon-xs",
  variant = "overlay",
}: Pick<
  React.ComponentProps<typeof Button>,
  "className" | "size" | "variant"
>) {
  const { images, onDownload } = useImageGallery()
  const index = React.useContext(GalleryItemContext)
  if (index === null || !onDownload || !images[index]) return null
  const image = images[index]

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      aria-label={`Download ${image.alt || `image ${index + 1}`}`}
      onClick={() => void onDownload(index)}
    >
      <DownloadIcon />
    </Button>
  )
}
