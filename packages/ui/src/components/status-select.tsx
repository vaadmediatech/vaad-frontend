"use client"

import { cn } from "cn"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu"
import { Spinner } from "./spinner"
import { StatusBadge, type StatusDefinition } from "./status-badge"

export type StatusSelectProps<T extends string> = {
  value: T | string
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  label: string
  definitions?: Record<string, StatusDefinition>
  pending?: boolean
  success?: boolean
  disabled?: boolean
  className?: string
  menuClassName?: string
}

export function StatusSelect<T extends string>({
  value,
  options,
  onChange,
  label,
  definitions,
  pending,
  success,
  disabled,
  className,
  menuClassName,
}: StatusSelectProps<T>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={disabled || pending}
        aria-label={label}
        className={cn("inline-flex items-center gap-1", className)}
      >
        <StatusBadge size="sm" status={value} definitions={definitions} />
        {pending ? (
          <Spinner />
        ) : success ? (
          <CheckIcon className="size-3.5 text-success" />
        ) : (
          <ChevronDownIcon className="size-3.5 text-muted-foreground" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className={cn("w-36", menuClassName)}>
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
            {option.value === value && <CheckIcon className="ml-auto" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
