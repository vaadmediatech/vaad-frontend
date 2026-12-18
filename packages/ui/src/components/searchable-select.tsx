"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@vaad/ui/components/combobox"
import { type ReactNode, useState } from "react"

export type SearchableSelectOption = { value: string; label: string }

export type SearchableSelectProps = {
  id?: string
  options: SearchableSelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder: string
  searchPlaceholder?: string
  emptyText?: string
  action?: (close: () => void) => ReactNode
}

export function SearchableSelect({
  id,
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder = "Search",
  emptyText = "No results found.",
  action,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false)
  return (
    <Combobox
      open={open}
      onOpenChange={setOpen}
      items={options}
      value={options.find((option) => option.value === value) ?? null}
      itemToStringLabel={(option) => option.label}
      isItemEqualToValue={(a, b) => a.value === b.value}
      onValueChange={(option) => onChange(option?.value ?? "")}
    >
      <ComboboxTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            className="w-full justify-between font-normal"
          />
        }
      >
        <ComboboxValue>
          {options.find((option) => option.value === value)?.label ??
            placeholder}
        </ComboboxValue>
      </ComboboxTrigger>
      <ComboboxContent className="min-w-(--anchor-width)">
        <div className="flex items-center gap-1 p-1">
          <ComboboxInput
            showTrigger={false}
            placeholder={searchPlaceholder}
            className="m-0! min-w-0 flex-1"
          />
          {action?.(() => setOpen(false))}
        </div>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(option) => (
            <ComboboxItem key={option.value} value={option}>
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
