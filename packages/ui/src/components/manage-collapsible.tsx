"use client"

import { ChevronDownIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "./button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible"

export type ManageAction = {
  id: string
  label: string
  icon: ReactNode
  onSelect?: () => void
  content?: ReactNode
  disabled?: boolean
}

export function ManageCollapsible({
  actions,
  label = "Manage",
  defaultOpen = true,
}: {
  actions: ManageAction[]
  label?: string
  defaultOpen?: boolean
}) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <CollapsibleTrigger
        render={<Button type="button" className="group relative w-full" />}
      >
        {label}
        <ChevronDownIcon className="absolute right-3 size-4 transition-transform group-aria-expanded:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="mt-5 flex flex-col gap-1 rounded-lg border border-(--color-divider) bg-card p-2 shadow">
          {actions.map(({ id, label, icon, onSelect, disabled, content }) => (
            <li key={id}>
              {content ?? (
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full justify-start"
                  disabled={disabled}
                  onClick={onSelect}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-primary [&_svg]:size-5">{icon}</span>
                    {label}
                  </span>
                </Button>
              )}
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}
