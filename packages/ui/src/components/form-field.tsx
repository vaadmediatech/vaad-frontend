"use client"

import { Button } from "@vaad/ui/components/button"
import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@vaad/ui/components/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vaad/ui/components/tooltip"
import { InfoIcon } from "lucide-react"
import { type ComponentProps, type ReactNode, useId } from "react"

export function FormField({
  controlSize,
  label,
  error,
  hint,
  children,
}: {
  controlSize?: ComponentProps<typeof Input>["controlSize"]
  label: string
  error?: string
  hint?: string
  children: (id: string) => ReactNode
}) {
  const id = useId()
  return (
    <Field
      data-invalid={!!error}
      className={controlSize === "lg" ? "gap-1.5" : undefined}
    >
      <div className="flex min-h-6 items-center gap-1">
        <FieldLabel
          htmlFor={id}
          className={controlSize === "lg" ? "text-base font-medium" : undefined}
        >
          {label}
        </FieldLabel>
        {hint && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`About ${label}`}
                />
              }
            >
              <InfoIcon />
            </TooltipTrigger>
            <TooltipContent side="right">{hint}</TooltipContent>
          </Tooltip>
        )}
      </div>
      {children(id)}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  )
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  error,
  hint,
  placeholder = "Select an option",
}: {
  label: string
  value: string
  options: { label: string; value: string }[]
  onChange: (value: string) => void
  error?: string
  hint?: string
  placeholder?: string
}) {
  return (
    <FormField label={label} error={error} hint={hint}>
      {(id) => (
        <Select
          value={value || null}
          onValueChange={(next) => onChange(next ?? "")}
        >
          <SelectTrigger id={id} className="w-full" aria-invalid={!!error}>
            <SelectValue>
              {options.find((option) => option.value === value)?.label ??
                placeholder}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </FormField>
  )
}

export type TextFieldProps = Omit<
  ComponentProps<typeof Input>,
  "aria-invalid" | "id"
> & {
  label: string
  error?: string
  hint?: string
}

export function TextField({
  label,
  error,
  hint,
  ...inputProps
}: TextFieldProps) {
  return (
    <FormField
      controlSize={inputProps.controlSize}
      label={label}
      error={error}
      hint={hint}
    >
      {(id) => <Input id={id} aria-invalid={!!error} {...inputProps} />}
    </FormField>
  )
}

export function NumberField({
  label,
  value,
  onChange,
  error,
  prefix,
  suffix,
}: {
  label: string
  value: number
  onChange: (value: number) => void
  error?: string
  prefix?: string
  suffix?: string
}) {
  return (
    <FormField label={label} error={error}>
      {(id) => (
        <InputGroup>
          {prefix && <InputGroupAddon>{prefix}</InputGroupAddon>}
          <InputGroupInput
            id={id}
            type="number"
            min={0}
            step="any"
            value={value || ""}
            aria-invalid={!!error}
            onChange={(event) =>
              onChange(
                event.target.value === "" ? 0 : Number(event.target.value)
              )
            }
          />
          {suffix && (
            <InputGroupAddon align="inline-end">{suffix}</InputGroupAddon>
          )}
        </InputGroup>
      )}
    </FormField>
  )
}
