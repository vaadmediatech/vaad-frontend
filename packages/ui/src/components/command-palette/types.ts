import type { LucideIcon } from "lucide-react"

export type CommandPaletteItem = {
  id: string
  label: string
  kind: "page" | "action"
  section?: string
  keywords?: readonly string[]
  icon?: LucideIcon
}

export type CommandPaletteProps<T extends CommandPaletteItem> = {
  items: readonly T[]
  onSelect: (item: T) => void
  currentItemId?: string
  placeholder?: string
}
