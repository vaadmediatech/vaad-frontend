"use client"

import { cn } from "cn"
import { SearchIcon } from "lucide-react"
import type { ComponentProps } from "react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group"

export type SearchInputProps = Omit<
  ComponentProps<typeof InputGroupInput>,
  "value" | "onChange"
> & {
  value: string
  onValueChange: (value: string) => void
  groupClassName?: string
}

export function SearchInput({
  value,
  onValueChange,
  groupClassName,
  placeholder = "Search",
  ...props
}: SearchInputProps) {
  return (
    <InputGroup className={cn("w-full sm:w-72", groupClassName)}>
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        {...props}
      />
    </InputGroup>
  )
}
