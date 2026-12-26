"use client"

import { Button } from "@vaad/ui/components/button"
import { ButtonGroup, ButtonGroupText } from "@vaad/ui/components/button-group"
import { MinusIcon, PlusIcon } from "lucide-react"

export function DurationControl({
  months,
  onChange,
}: {
  months: number
  onChange: (months: number) => void
}) {
  return (
    <ButtonGroup shape="pill" aria-label="Duration in months">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Decrease duration"
        disabled={months <= 1}
        onClick={() => onChange(months - 1)}
      >
        <MinusIcon />
      </Button>
      <ButtonGroupText variant="plain" className="min-w-24 justify-center">
        {months} {months === 1 ? "Month" : "Months"}
      </ButtonGroupText>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Increase duration"
        onClick={() => onChange(months + 1)}
      >
        <PlusIcon />
      </Button>
    </ButtonGroup>
  )
}
