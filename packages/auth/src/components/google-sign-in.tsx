"use client"

import { Button } from "@vaad/ui/components/button"
import { cn } from "@vaad/ui/lib/utils"
import { ArrowRightIcon } from "lucide-react"
import Image from "next/image"

import { authIcons } from "../assets/icons"

export function GoogleSignIn({
  onSignIn,
  pending,
  compact = false,
}: {
  onSignIn: () => void | Promise<void>
  pending: boolean
  compact?: boolean
}) {
  return (
    <div className={cn("mt-10", compact && "mt-5 lg:mt-10")}>
      <div
        className={cn(
          "mb-10 flex items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border/40 after:h-px after:flex-1 after:bg-border/40",
          compact && "mb-5 lg:mb-10"
        )}
      >
        Or
      </div>
      <Button
        type="button"
        variant="outline"
        className="h-12 w-full justify-start"
        disabled={pending}
        onClick={() => void onSignIn()}
      >
        <Image src={authIcons.google} alt="" width={20} height={20} />
        Continue with Google
        <ArrowRightIcon className="ml-auto" aria-hidden="true" />
      </Button>
    </div>
  )
}
