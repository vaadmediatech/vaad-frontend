"use client"

import { PlusIcon, XIcon } from "lucide-react"

import { Button } from "./button"
import { FieldError } from "./field"
import { Input } from "./input"

export type PhotoUrlInputProps = {
  value: string[]
  onChange: (urls: string[]) => void
  error?: string
  disabled?: boolean
}

export function PhotoUrlInput({
  value,
  onChange,
  error,
  disabled,
}: PhotoUrlInputProps) {
  const urls = value.length ? value : [""]
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Image URLs</p>
      {urls.map((url, index) => (
        <div key={index} className="flex items-center gap-2">
          <Input
            type="url"
            aria-label={`Image URL ${index + 1}`}
            aria-invalid={!!error}
            value={url}
            disabled={disabled}
            placeholder="https://"
            onChange={(event) =>
              onChange(
                urls.map((item, i) => (i === index ? event.target.value : item))
              )
            }
          />
          {urls.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled}
              aria-label={`Remove image URL ${index + 1}`}
              onClick={() => onChange(urls.filter((_, i) => i !== index))}
            >
              <XIcon />
            </Button>
          )}
        </div>
      ))}
      {error && <FieldError>{error}</FieldError>}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled || !urls.at(-1)?.trim()}
        onClick={() => onChange([...urls, ""])}
      >
        <PlusIcon /> Add another URL
      </Button>
    </div>
  )
}
