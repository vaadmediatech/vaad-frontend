import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BoardDetailsPage } from "@/features/billboards/components/details/board-details-page"
import {
  getBoardDetails,
  getFeaturedBoardIds,
} from "@/features/billboards/services/actions/board-details"

type Props = { params: Promise<{ id: string }> }

export const revalidate = 60

export async function generateStaticParams() {
  return getFeaturedBoardIds()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const board = await getBoardDetails((await params).id)
  if (!board) return { title: "Board not found" }
  const title = `${board.productType} in ${board.city}, ${board.state}`
  const description = `Explore ${board.mediaType} advertising at ${board.locationAddress}.`
  return {
    title,
    description,
    alternates: { canonical: `/billboards/${board._id}` },
    openGraph: {
      title,
      description,
      url: `/billboards/${board._id}`,
      images: board.photos?.[0] ? [board.photos[0]] : [],
    },
    twitter: {
      card: board.photos?.[0] ? "summary_large_image" : "summary",
      title,
      description,
      ...(board.photos?.[0] ? { images: [board.photos[0]] } : {}),
    },
  }
}

export default async function Page({ params }: Props) {
  const board = await getBoardDetails((await params).id)
  if (!board) notFound()
  return <BoardDetailsPage board={board} />
}
