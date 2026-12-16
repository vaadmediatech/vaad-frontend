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

/** Matches a route exactly or by a complete child segment, keeping the root route exact. */
export function isCurrentPath(
  pathname: string,
  { href, exact = false }: { href: string; exact?: boolean }
) {
  return (
    pathname === href ||
    (!exact && href !== "/" && pathname.startsWith(`${href}/`))
  )
}
