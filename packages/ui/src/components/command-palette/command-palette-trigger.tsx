"use client"

import { Button } from "@vaad/ui/components/button"
import { SearchIcon } from "lucide-react"
import { type ComponentProps, useSyncExternalStore } from "react"

const subscribe = () => () => {}
const getIsMac = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform)
const getServerIsMac = () => false

export function CommandPaletteTrigger(props: ComponentProps<typeof Button>) {
  const isMac = useSyncExternalStore(subscribe, getIsMac, getServerIsMac)
  return (
    <Button
      variant="outline"
      aria-label="Search pages and actions"
      aria-haspopup="dialog"
      className="h-10 w-10 justify-center border-border bg-muted/40 text-muted-foreground hover:bg-muted sm:w-60 sm:justify-start sm:gap-2.5 sm:px-3"
      {...props}
    >
      <SearchIcon aria-hidden="true" className="size-4" />
      <span className="hidden flex-1 text-left font-normal sm:inline">
        Search
      </span>
      <kbd className="hidden rounded-md border border-border bg-background px-1.5 py-0.5 text-[11px] font-medium sm:inline">
        {isMac ? "⌘ K" : "Ctrl K"}
      </kbd>
    </Button>
  )
}
