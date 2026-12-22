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
import { Loading } from "@vaad/ui/components/loading"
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
  /** Supply this when options are filtered by a remote service. */
  onSearchChange?: (search: string) => void
  selectedOption?: SearchableSelectOption
  disabled?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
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
  onSearchChange,
  selectedOption,
  disabled = false,
  loading = false,
  error,
  onRetry,
  action,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false)
  const selected =
    options.find((option) => option.value === value) ??
    (selectedOption?.value === value ? selectedOption : null)
  return (
    <Combobox
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) onSearchChange?.("")
      }}
      items={options}
      filter={onSearchChange ? null : undefined}
      onInputValueChange={onSearchChange}
      value={selected}
      itemToStringLabel={(option) => option.label}
      isItemEqualToValue={(a, b) => a.value === b.value}
      onValueChange={(option) => onChange(option?.value ?? "")}
    >
      <ComboboxTrigger
        render={
          <Button
            id={id}
            type="button"
            disabled={disabled}
            variant="outline"
            className="w-full justify-between font-normal"
          />
        }
      >
        <ComboboxValue>{selected?.label ?? placeholder}</ComboboxValue>
      </ComboboxTrigger>
      <ComboboxContent className="min-w-0">
        <div className="flex items-center gap-1 p-1">
          <ComboboxInput
            showTrigger={false}
            placeholder={searchPlaceholder}
            className="m-0! min-w-0 flex-1"
          />
          {action?.(() => setOpen(false))}
        </div>
        {loading ? (
          <Loading className="p-3 text-xs" label="Loading options…" />
        ) : error ? (
          <div className="flex flex-col items-start gap-2 p-3">
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
            {onRetry && (
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={onRetry}
              >
                Retry
              </Button>
            )}
          </div>
        ) : (
          <>
            <ComboboxEmpty>{emptyText}</ComboboxEmpty>
            <ComboboxList>
              {(option) => (
                <ComboboxItem key={option.value} value={option}>
                  {option.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </>
        )}
      </ComboboxContent>
    </Combobox>
  )
}
