export const MAX_UPLOAD_FILE_SIZE_BYTES = 5 * 1024 * 1024

/** Returns whether a file is within the shared upload-size limit. */
export function isFileWithinSizeLimit(
  file: Pick<File, "size">,
  maxBytes = MAX_UPLOAD_FILE_SIZE_BYTES
) {
  return file.size <= maxBytes
}

/** Recognize PDF URLs and filenames, including those with query strings. */
export function isPdfFile(name: string, contentType?: string | null) {
  return (
    contentType?.toLowerCase() === "application/pdf" ||
    /\.pdf(?:[?#]|$)/i.test(name)
  )
}

export function isImageFile(contentType?: string | null) {
  return contentType?.toLowerCase().startsWith("image/") ?? false
}

/** Format byte counts with a suitable binary unit. */
export function formatFileSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes < 0) return "—"
  const units = ["B", "KB", "MB", "GB", "TB"]
  const index =
    bytes === 0
      ? 0
      : Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const value = bytes / 1024 ** Math.max(0, index)
  return `${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 1 }).format(value)} ${units[Math.max(0, index)]}`
}

export type FileKind =
  | "pdf"
  | "image"
  | "video"
  | "audio"
  | "spreadsheet"
  | "document"
  | "archive"
  | "file"

/** Identify a file from its MIME type or filename when MIME data is missing. */
export function getFileKind(
  name: string,
  contentType?: string | null
): FileKind {
  const mime = contentType?.toLowerCase().split(";")[0]?.trim() ?? ""
  const extension = name?.toLowerCase().split(/[?#]/)[0]?.split(".").pop() ?? ""
  if (isPdfFile(name, mime)) return "pdf"
  if (
    mime.startsWith("image/") ||
    /^(png|jpe?g|gif|webp|svg|avif)$/.test(extension)
  )
    return "image"
  if (mime.startsWith("video/") || /^(mp4|mov|webm|avi)$/.test(extension))
    return "video"
  if (mime.startsWith("audio/") || /^(mp3|wav|ogg|m4a)$/.test(extension))
    return "audio"
  if (/spreadsheet|excel|csv/.test(mime) || /^(xlsx?|csv|ods)$/.test(extension))
    return "spreadsheet"
  if (
    /word|text\/|opendocument.text/.test(mime) ||
    /^(docx?|txt|odt|rtf)$/.test(extension)
  )
    return "document"
  if (
    /zip|compressed|archive/.test(mime) ||
    /^(zip|rar|7z|tar|gz)$/.test(extension)
  )
    return "archive"
  return "file"
}
