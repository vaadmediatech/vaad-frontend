import type { CommandPaletteItem } from "./types"

type PageEntry<T> =
  | { type: "page"; item: T }
  | { type: "group"; section: string; parent?: T; children: T[] }

/** Groups pages by their declared section while preserving catalogue order. */
export function groupPalettePages<T extends CommandPaletteItem>(
  items: readonly T[]
): PageEntry<T>[] {
  const pages = items.filter((item) => item.kind === "page")
  const sections = new Set(
    pages.flatMap((item) => (item.section ? [item.section] : []))
  )
  const seen = new Set<string>()
  const entries: PageEntry<T>[] = []

  for (const item of pages) {
    const section =
      item.section ?? (sections.has(item.label) ? item.label : undefined)
    if (!section) {
      entries.push({ type: "page", item })
      continue
    }
    if (seen.has(section)) continue
    seen.add(section)
    const parent = pages.find((page) => !page.section && page.label === section)
    const children = pages.filter(
      (page) => page.section === section && page !== parent
    )
    entries.push({ type: "group", section, parent, children })
  }

  return entries
}
