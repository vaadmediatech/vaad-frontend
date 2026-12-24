"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@vaad/ui/components/input-group"
import { Search, X } from "lucide-react"
import { useState } from "react"

export function BlogSearchInput({
  value,
  defaultValue = "",
  onValueChange,
  name,
  id,
  placeholder = "Search posts...",
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  id?: string
  placeholder?: string
  className?: string
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const search = value ?? internalValue
  const updateSearch = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue)
    onValueChange?.(nextValue)
  }

  return (
    <InputGroup className={className}>
      <InputGroupAddon>
        <Search aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        name={name}
        type="text"
        aria-label={placeholder}
        placeholder={placeholder}
        value={search}
        onChange={(event) => updateSearch(event.target.value)}
      />
      {search && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Clear search"
            onClick={() => updateSearch("")}
          >
            <X aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}
