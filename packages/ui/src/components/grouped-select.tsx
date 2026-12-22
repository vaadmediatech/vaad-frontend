"use client"

import { cn } from "cn"
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "./button"
import { Checkbox } from "./checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { SearchInput } from "./search-input"

export function GroupedSelect({
  id,
  valueLabel,
  children,
  disabled,
  open,
  onOpenChange,
}: {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  id?: string
  valueLabel: ReactNode
  children: ReactNode
  disabled?: boolean
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            disabled={disabled}
            className="w-full justify-between"
          />
        }
      >
        <span className="truncate">{valueLabel}</span>
        <ChevronDownIcon />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 max-w-[calc(100vw-2rem)]">
        {children}
      </PopoverContent>
    </Popover>
  )
}

export function GroupedSelectSearch({
  value,
  onValueChange,
  placeholder = "Search",
}: {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <SearchInput
      value={value}
      onValueChange={onValueChange}
      placeholder={placeholder}
      groupClassName="w-full sm:w-full"
    />
  )
}

export function GroupedSelectList({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("max-h-72 space-y-1 overflow-y-auto", className)}
      {...props}
    />
  )
}

export function GroupedSelectGroup({
  label,
  open,
  onOpenChange,
  children,
}: {
  label: ReactNode
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}) {
  return (
    <Collapsible open={open} onOpenChange={onOpenChange}>
      <CollapsibleTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            className="w-full justify-between"
          />
        }
      >
        {label}
        <ChevronRightIcon className={open ? "rotate-90" : undefined} />
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-2 py-2 pl-4">
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}

export function GroupedSelectOption({
  label,
  checked,
  onCheckedChange,
  disabled,
}: {
  label: ReactNode
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 px-2 py-1 text-sm">
      <Checkbox
        checked={checked}
        disabled={disabled}
        onCheckedChange={(value) => onCheckedChange(value === true)}
      />
      {label}
    </label>
  )
}

export function GroupedSelectError({
  onRetry,
  children,
}: {
  onRetry: () => void
  children: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 p-2">
      <span role="alert" className="text-xs text-destructive">
        {children}
      </span>
      <Button type="button" variant="outline" size="xs" onClick={onRetry}>
        Retry
      </Button>
    </div>
  )
}
