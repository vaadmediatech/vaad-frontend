"use client"

import { PencilIcon, XIcon } from "lucide-react"
import { useRef } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"

export type AvatarUploadProps = {
  src?: string | null
  fallback: string
  progress?: number | null
  disabled?: boolean
  accept?: string
  onSelect: (file: File) => void
  onRemove?: () => void
  alt?: string
}

/** Avatar picker with optional upload progress and a photo removal affordance. */
export function AvatarUpload({
  src,
  fallback,
  progress,
  disabled = false,
  accept = "image/*",
  onSelect,
  onRemove,
  alt = "Profile photo",
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const isUploading = progress != null

  return (
    <div className="relative inline-flex">
      <Avatar size="xl">
        {src && <AvatarImage src={src} alt={alt} />}
        <AvatarFallback>{fallback}</AvatarFallback>
        {isUploading && <AvatarUploadProgress progress={progress} />}
      </Avatar>
      <Button
        type="button"
        size="icon-sm"
        aria-label="Change profile photo"
        className="absolute -top-1 -right-1 rounded-full ring-2 ring-background"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        <PencilIcon aria-hidden="true" />
      </Button>
      {src && onRemove && (
        <Button
          type="button"
          size="icon-xs"
          variant="destructive-solid"
          aria-label="Remove profile photo"
          className="absolute right-0 bottom-0 rounded-full ring-2 ring-background"
          disabled={disabled}
          onClick={onRemove}
        >
          <XIcon aria-hidden="true" />
        </Button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        aria-label="Choose a profile photo"
        disabled={disabled}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          if (file) onSelect(file)
          event.currentTarget.value = ""
        }}
      />
    </div>
  )
}

function AvatarUploadProgress({ progress }: { progress: number }) {
  const value = Math.max(0, Math.min(100, Math.round(progress)))

  return (
    <div
      className="absolute inset-0 grid place-items-center rounded-full bg-background/65"
      role="progressbar"
      aria-label="Photo upload"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={`${value}% uploaded`}
    >
      <svg
        className="absolute inset-0 size-full -rotate-90"
        viewBox="0 0 80 80"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="40"
          r="35"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="5"
        />
        <circle
          cx="40"
          cy="40"
          r="35"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${value} 100`}
          className="transition-all duration-150"
        />
      </svg>
      <span className="relative rounded-full bg-background/80 px-1 text-xs font-semibold text-foreground">
        {value}%
      </span>
    </div>
  )
}
