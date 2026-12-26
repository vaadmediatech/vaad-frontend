"use client"

import { useAutoReset } from "@vaad/hooks/use-auto-reset"
import { copyToClipboard } from "@vaad/lib/clipboard"
import { Button } from "@vaad/ui/components/button"
import { toast } from "@vaad/ui/components/notify"
import { CheckIcon, CopyIcon } from "lucide-react"
import { useCallback, useState } from "react"

export type CopyButtonProps = {
  value: string
  label: string
  className?: string
  variant?: "ghost" | "ghost-primary" | "outline-primary"
}

/** Copies a value and briefly confirms success with the shared auto-reset hook. */
export function CopyButton({
  value,
  label,
  className,
  variant = "ghost",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const reset = useCallback(() => setCopied(false), [])
  useAutoReset({ active: copied, onReset: reset })

  async function copy() {
    if (copied) setCopied(false)
    try {
      await copyToClipboard(value)
      setCopied(true)
      toast.success(`${label} copied to clipboard.`)
    } catch {
      toast.error(`Could not copy ${label.toLowerCase()}.`)
    }
  }

  const Icon = copied ? CheckIcon : CopyIcon
  return (
    <Button
      type="button"
      variant={variant}
      size="icon-sm"
      className={className}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? "Copied" : `Copy ${label}`}
      onClick={() => void copy()}
    >
      <Icon aria-hidden="true" />
    </Button>
  )
}
