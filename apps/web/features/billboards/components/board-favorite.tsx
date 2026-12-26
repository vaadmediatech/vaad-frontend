"use client"

import { buttonVariants } from "@vaad/ui/components/button"
import { cn } from "@vaad/ui/lib/utils"

import { icons } from "@/constants/icons"

import { useToggleFavorite } from "../hooks/mutations/use-toggle-favorite"
import type { BoardFavoriteProps } from "../types"

export function BoardFavorite({ id, favorite = false }: BoardFavoriteProps) {
  const {
    toggle,
    pending,
    favorite: selected,
  } = useToggleFavorite(id, favorite)
  return (
    <button
      type="button"
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-sm" }),
        "absolute right-2 bottom-2 z-10 rounded-full bg-background/90"
      )}
      aria-label={selected ? "Remove from watchlist" : "Save to watchlist"}
      aria-pressed={selected}
      disabled={pending}
      onClick={toggle}
    >
      <icons.Heart
        className={selected ? "fill-primary text-primary" : undefined}
      />
    </button>
  )
}
