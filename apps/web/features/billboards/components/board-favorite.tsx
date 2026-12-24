"use client"

import { buttonVariants } from "@vaad/ui/components/button"
import { cn } from "@vaad/ui/lib/utils"

import { icons } from "@/constants/icons"

import { useToggleFavorite } from "../hooks/mutations/use-toggle-favorite"

export function BoardFavorite({
  id,
  favorite = false,
}: {
  id: string
  favorite?: boolean
}) {
  const { toggle, pending } = useToggleFavorite(id, favorite)
  return (
    <button
      type="button"
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-sm" }),
        "absolute right-2 bottom-2 z-10 rounded-full bg-background/90"
      )}
      aria-label={favorite ? "Remove from watchlist" : "Save to watchlist"}
      aria-pressed={favorite}
      disabled={pending}
      onClick={toggle}
    >
      <icons.Heart
        className={favorite ? "fill-primary text-primary" : undefined}
      />
    </button>
  )
}
