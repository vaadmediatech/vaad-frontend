import type { PublicBoardDetails } from "@vaad/billboards"
import { formatCurrency } from "@vaad/lib"
import { MapPinIcon } from "lucide-react"
import { Suspense } from "react"

import { HeroBackground } from "@/components/hero-background"
import { images } from "@/constants/images"
import { getBoardPrice } from "@/features/billboards/lib/board-price"

import { BoardAvailability } from "../board-availability"
import { BoardBookingControls } from "./board-booking-controls"
import { BoardGallery } from "./board-gallery"
import { SimilarBoards } from "./similar-boards"

export function BoardDetailsPage({ board }: { board: PublicBoardDetails }) {
  const price = getBoardPrice(board)
  const location = [board.locationAddress, board.city, board.state]
    .filter(Boolean)
    .join(", ")
  const details = [
    ["Billboard Type", board.mediaType],
    ["Product Type", board.productType],
    [
      "Dimension",
      board.width && board.height
        ? `${board.width} × ${board.height} ${board.dimension}`
        : null,
    ],
    ["Illumination", board.illumination],
    ["Location", board.locationAddress],
    ["City", board.city],
    ["Landmark", board.landmark],
  ]

  return (
    <>
      <HeroBackground image={images.hero}>
        <div className="mx-auto max-w-[1600px] px-6 pb-12 md:px-12 md:pb-16 lg:px-20">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {board.mediaType} in {board.city}, {board.state}
          </h1>
          <p className="mt-4 text-sm text-white/85 md:text-base">
            Find the best {board.mediaType} advertising spaces in {board.city}
          </p>
        </div>
      </HeroBackground>
      <main className="mx-auto max-w-[1600px] px-6 py-10 md:px-12 lg:px-20 lg:py-16">
        <div className="grid items-stretch gap-3 lg:grid-cols-[1.08fr_0.92fr] lg:gap-x-12">
          <BoardGallery photos={board.photos ?? []} title={board.productType} />
          <section className="min-w-0 lg:col-start-2 lg:row-start-1">
            <h2 className="text-2xl font-semibold md:text-3xl">
              {board.productType}
            </h2>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-muted-foreground">
                {board.locationAddress}, {board.state}
              </p>
              <BoardAvailability board={board} />
            </div>
            <h3 className="mt-7 font-semibold">Product details</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
              {details.map(([label, value]) =>
                value ? (
                  <li key={label}>
                    {label}: {value}
                  </li>
                ) : null
              )}
              <li>
                Rate:{" "}
                {price.original !== null && (
                  <span className="mr-2 text-muted-foreground line-through">
                    {formatCurrency(price.original, {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                )}
                <span className="text-lg font-semibold">
                  {formatCurrency(price.price, { maximumFractionDigits: 0 })}
                </span>
                <span className="text-muted-foreground">/month</span>
              </li>
            </ul>
            {board.description && (
              <p className="mt-4 text-sm text-muted-foreground">
                {board.description}
              </p>
            )}
            <h3 className="mt-5 text-sm font-medium">Location</h3>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm underline"
            >
              <MapPinIcon className="size-4 shrink-0" /> {location}
            </a>
            <Suspense
              fallback={
                <div className="mt-7 h-40 animate-pulse rounded-lg bg-muted" />
              }
            >
              <BoardBookingControls board={board} />
            </Suspense>
          </section>
        </div>
        <Suspense
          fallback={
            <div className="mt-16 h-48 animate-pulse rounded-lg bg-muted" />
          }
        >
          <SimilarBoards board={board} />
        </Suspense>
      </main>
    </>
  )
}
