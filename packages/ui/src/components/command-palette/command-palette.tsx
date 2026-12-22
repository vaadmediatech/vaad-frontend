"use client"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@vaad/ui/components/command"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Command as CommandPrimitive } from "cmdk"
import {
  ChevronDownIcon,
  ChevronRightIcon,
  CornerDownLeftIcon,
  FileTextIcon,
  SearchIcon,
  ZapIcon,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { CommandPaletteTrigger } from "./command-palette-trigger"
import { groupPalettePages } from "./page-groups"
import type { CommandPaletteItem, CommandPaletteProps } from "./types"

/** Searches app-supplied commands and delegates activation to the caller. */
export function CommandPalette<T extends CommandPaletteItem>({
  items,
  onSelect,
  currentItemId,
  placeholder = "Search pages or actions…",
}: CommandPaletteProps<T>) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set())
  const previousFocus = useRef<HTMLElement | null>(null)
  const isOpen = useRef(false)

  function openPalette() {
    if (isOpen.current) return
    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    isOpen.current = true
    setSearch("")
    setOpen(true)
  }

  function changeOpen(next: boolean) {
    isOpen.current = next
    setOpen(next)
    if (!next) setSearch("")
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event?.key?.toLowerCase() !== "k" ||
        !(event.metaKey || event.ctrlKey) ||
        event.altKey ||
        event.shiftKey ||
        event.isComposing ||
        event.repeat ||
        event.defaultPrevented
      )
        return
      event.preventDefault()
      if (isOpen.current) return
      previousFocus.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null
      isOpen.current = true
      setSearch("")
      setOpen(true)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  function renderItem(item: T, label?: string, showSection = true) {
    const isCurrent = item.kind === "page" && item.id === currentItemId
    const Icon = item.icon ?? (item.kind === "action" ? ZapIcon : FileTextIcon)
    return (
      <CommandItem
        key={item.id}
        value={item.id}
        aria-current={isCurrent ? "page" : undefined}
        keywords={[item.label, item.section ?? "", ...(item.keywords ?? [])]}
        className="min-h-10 gap-3 rounded-md px-2.5 py-1.5 data-selected:bg-muted data-selected:text-foreground [&>svg:last-child]:hidden"
        onSelect={() => {
          changeOpen(false)
          onSelect(item)
        }}
      >
        <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground group-data-selected/command-item:text-primary">
          <Icon aria-hidden="true" className="size-[18px]" />
        </span>
        <span className="min-w-0 flex-1 truncate font-medium">
          {label ?? item.label}
        </span>
        <span className="flex min-w-0 items-center gap-2 group-data-selected/command-item:mr-5">
          {showSection && item.section ? (
            <span className="max-w-28 truncate text-xs text-muted-foreground">
              {item.section}
            </span>
          ) : null}
          {isCurrent ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-primary">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary"
              />
              Current page
            </span>
          ) : null}
        </span>
        <CornerDownLeftIcon
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 size-3.5 text-muted-foreground opacity-0 group-data-selected/command-item:opacity-100"
        />
      </CommandItem>
    )
  }

  function toggleSection(section: string) {
    setExpanded((previous) => {
      const next = new Set(previous)
      if (next.has(section)) next.delete(section)
      else next.add(section)
      return next
    })
  }

  return (
    <>
      <CommandPaletteTrigger onClick={openPalette} />
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent
          showCloseButton={false}
          variant="flush"
          className="top-[min(14vh,7rem)] max-h-[calc(100dvh-2rem)] -translate-y-0 gap-0 overflow-hidden rounded-xl border border-border bg-popover shadow-[0_16px_48px_-16px_rgba(0,0,0,0.28),0_2px_8px_rgba(0,0,0,0.08)] ring-0 sm:max-w-[34rem] data-open:animate-none data-closed:animate-none"
          finalFocus={() =>
            previousFocus.current?.isConnected ? previousFocus.current : true
          }
        >
          <DialogTitle className="sr-only">Command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Search for dashboard pages and actions.
          </DialogDescription>
          <Command className="min-h-0 rounded-none! bg-transparent p-0">
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5 sm:px-5">
              <SearchIcon
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground"
              />
              <CommandPrimitive.Input
                value={search}
                onValueChange={setSearch}
                placeholder={placeholder}
                aria-label="Search pages and actions"
                className="min-w-0 flex-1 bg-transparent text-base font-normal text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground"
              />
              <DialogClose className="rounded border border-border px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                Esc
              </DialogClose>
            </div>
            <CommandList className="max-h-[min(25rem,55dvh)] px-2 py-2 sm:px-2.5">
              <CommandEmpty>
                <p className="font-medium">No matching commands</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try another page or action name.
                </p>
              </CommandEmpty>
              {(["action", "page"] as const).map((kind) => {
                const group = items.filter((item) => item.kind === kind)
                if (!group.length) return null
                return (
                  <CommandGroup
                    key={kind}
                    className="**:[[cmdk-group-heading]]:px-2.5 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium"
                    heading={kind === "action" ? "Quick actions" : "Pages"}
                  >
                    {kind === "page" && !search.trim()
                      ? groupPalettePages(items).map((entry) => {
                          if (entry.type === "page")
                            return renderItem(entry.item)
                          const { section, parent, children } = entry
                          const isExpanded = expanded.has(section)
                          const containsCurrent =
                            parent?.id === currentItemId ||
                            children.some((child) => child.id === currentItemId)
                          const Icon =
                            parent?.icon ?? children[0]?.icon ?? FileTextIcon
                          const Chevron = isExpanded
                            ? ChevronDownIcon
                            : ChevronRightIcon
                          return (
                            <div key={section}>
                              <CommandItem
                                value={`section:${section}`}
                                aria-expanded={isExpanded}
                                className="min-h-10 gap-3 rounded-md px-2.5 py-1.5 data-selected:bg-muted data-selected:text-foreground [&>svg:last-child]:hidden"
                                onSelect={() => toggleSection(section)}
                              >
                                <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
                                  <Icon
                                    aria-hidden="true"
                                    className="size-[18px]"
                                  />
                                </span>
                                <span className="flex-1 font-medium">
                                  {section}
                                </span>
                                {containsCurrent && !isExpanded ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs text-primary">
                                    <span
                                      aria-hidden="true"
                                      className="size-1.5 rounded-full bg-primary"
                                    />
                                    Current section
                                  </span>
                                ) : null}
                                <Chevron
                                  aria-hidden="true"
                                  className="size-4 text-muted-foreground"
                                />
                              </CommandItem>
                              {isExpanded ? (
                                <div className="ml-5 border-l border-border pl-2">
                                  {parent
                                    ? renderItem(
                                        parent,
                                        `${section} overview`,
                                        false
                                      )
                                    : null}
                                  {children.map((child) =>
                                    renderItem(child, undefined, false)
                                  )}
                                </div>
                              ) : null}
                            </div>
                          )
                        })
                      : group.map((item) => renderItem(item))}
                  </CommandGroup>
                )
              })}
            </CommandList>
          </Command>
          <div className="flex flex-wrap items-center gap-4 border-t border-border bg-muted/20 px-4 py-2 text-xs text-muted-foreground sm:px-5">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5">
                ↑ ↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5">
                <CornerDownLeftIcon aria-hidden="true" className="size-3" />
              </kbd>
              Open
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
