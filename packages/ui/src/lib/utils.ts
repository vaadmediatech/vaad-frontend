export { cn } from "cn"

/** Standalone SVG placeholder; colors must be self-contained in a data URL. */
export function shimmer(width: number, height: number) {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new RangeError("Shimmer dimensions must be positive finite numbers")
  }

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#ddd" offset="20%" />
      <stop stop-color="#ccc" offset="50%" />
      <stop stop-color="#ddd" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="#ddd" />
  <rect width="${width}" height="${height}" fill="url(#g)" />
</svg>`
}

/** Encode UTF-8 text consistently in browsers, Node.js, and Edge runtimes. */
export function toBase64(value: string) {
  const bytes = new TextEncoder().encode(value)
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

/** Backwards-compatible name: encodes text, it does not fetch an image URL. */
export const imageUrlToBase64 = toBase64

/** Builds an avatar fallback from the first two words of a display name. */
export function getInitials(name: string, fallback = "VA") {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => Array.from(part)[0])
      .join("")
      .toUpperCase() || fallback
  )
}

/** Matches complete route segments, including Next.js dynamic route patterns. */
export function isCurrentPath(
  pathname: string,
  { href, exact = false }: { href: string; exact?: boolean }
) {
  const segments = (path: string) =>
    (path.split(/[?#]/, 1)[0] ?? "").split("/").filter(Boolean)
  const current = segments(pathname)
  const target = segments(href)
  if (!target.length) return !current.length

  let index = 0
  for (const segment of target) {
    if (/^\[\[\.\.\..+\]\]$/.test(segment)) return true
    if (/^\[\.\.\..+\]$/.test(segment)) return index < current.length
    if (index >= current.length) return false
    if (!/^\[[^\]]+\]$/.test(segment) && segment !== current[index])
      return false
    index++
  }
  return !exact || index === current.length
}

/** Selects the most specific matching sidebar link within a group. */
export function getActivePathLink<T extends { href: string; exact?: boolean }>(
  pathname: string,
  links: readonly T[]
) {
  const segments = (href: string) =>
    (href.split(/[?#]/, 1)[0] ?? "").split("/").filter(Boolean)
  const rank = (segment = "") =>
    segment.startsWith("[[...")
      ? 0
      : segment.startsWith("[...")
        ? 1
        : segment.startsWith("[")
          ? 2
          : 3
  const moreSpecific = (a: string, b: string) => {
    const left = segments(a)
    const right = segments(b)
    for (let i = 0; i < Math.min(left.length, right.length); i++) {
      const difference = rank(left[i]) - rank(right[i])
      if (difference) return difference > 0
    }
    return left.length > right.length
  }
  return links.reduce<T | undefined>((best, link) => {
    if (!isCurrentPath(pathname, link)) return best
    return !best || moreSpecific(link.href, best.href) ? link : best
  }, undefined)
}
