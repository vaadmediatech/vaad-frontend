import { pdfIcon } from "@vaad/assets/icons"
import { FileKind, getFileKind } from "@vaad/lib"
import { cn } from "cn"
import {
  FileArchiveIcon,
  FileAudioIcon,
  FileIcon,
  FileImageIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  FileVideoIcon,
} from "lucide-react"
import Image from "next/image"

export type FileTypeIconProps = {
  name: FileKind | (string & {})
  contentType?: string | null
  size?: number
  className?: string
}

const icons = {
  image: FileImageIcon,
  video: FileVideoIcon,
  audio: FileAudioIcon,
  spreadsheet: FileSpreadsheetIcon,
  document: FileTextIcon,
  archive: FileArchiveIcon,
  file: FileIcon,
}

/** Render the matching decorative icon for a file's name and MIME type. */
export function FileTypeIcon({
  name,
  contentType,
  size = 24,
  className,
}: FileTypeIconProps) {
  const kind = getFileKind(name, contentType)
  if (kind === "pdf") {
    return (
      <Image
        src={pdfIcon}
        alt=""
        width={size}
        height={size}
        className={cn("shrink-0", className)}
      />
    )
  }
  const Icon = icons[kind]
  return (
    <Icon
      aria-hidden="true"
      size={size}
      className={cn("shrink-0 text-muted-foreground", className)}
    />
  )
}
