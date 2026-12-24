export function readingTime(wordCount: number | null | undefined) {
  return Math.max(1, Math.ceil((wordCount || 0) / 200))
}

export function formatPostDate(value: string | null | undefined) {
  if (!value || Number.isNaN(Date.parse(value))) return null
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value))
}

export function selectFeatured<
  T extends { _id: string; slug: { current?: string } | null },
>(posts: T[], selected: { _id: string }[] | null) {
  const available = new Map(posts.map((post) => [post._id, post]))
  const featured: T[] = []
  const seen = new Set<string>()
  for (const post of [...(selected ?? []), ...posts]) {
    const published = available.get(post._id)
    if (!published?.slug?.current || seen.has(post._id)) continue
    featured.push(published)
    seen.add(post._id)
    if (featured.length === 5) break
  }
  return featured
}
