"use client"

import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { getInitials } from "../lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu"

export type UserDropdownProps = Pick<
  ComponentProps<typeof DropdownMenu>,
  "open" | "onOpenChange"
> & {
  name: string
  email?: string | null
  image?: string | null
  compactTrigger?: boolean
  children: ReactNode
}

export function UserDropdown({
  name,
  email,
  image,
  compactTrigger = false,
  children,
  open,
  onOpenChange,
}: UserDropdownProps) {
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger
        aria-label={`Open user menu for ${name}`}
        render={
          <Button
            className={cn("!gag-0", compactTrigger ? "px-0" : undefined)}
            variant="ghost"
          />
        }
      >
        <Avatar size="lg">
          {image && <AvatarImage src={image} alt="" />}
          <AvatarFallback>{getInitials(name)}</AvatarFallback>
        </Avatar>
        <ChevronDownIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block truncate font-medium text-foreground">
              {name}
            </span>
            {email && <span className="mt-1 block truncate">{email}</span>}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
