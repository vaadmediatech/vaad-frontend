"use client"

import { useLayoutEffect, useRef, useState } from "react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group"

export type AmountInputProps = {
  id?: string
  value: number
  onChange: (value: number) => void
  onBlur?: () => void
  prefix?: string
  suffix?: string
  invalid?: boolean
  disabled?: boolean
  placeholder?: string
}

function formatAmount(value: number) {
  return value
    ? value.toLocaleString("en-US", { maximumFractionDigits: 2 })
    : ""
}

function groupAmount(value: string) {
  const [whole, fraction] = value.split(".")
  const grouped = (whole ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return fraction === undefined ? grouped : `${grouped}.${fraction}`
}

/** Formats a non-negative amount for display and emits numeric values. */
export function AmountInput({
  id,
  value,
  onChange,
  onBlur,
  prefix,
  suffix,
  invalid,
  disabled,
  placeholder = "0",
}: AmountInputProps) {
  const [editing, setEditing] = useState({ value, text: formatAmount(value) })
  const input = useRef<HTMLInputElement>(null)
  const caret = useRef<number | null>(null)

  if (editing.value !== value) {
    setEditing({ value, text: formatAmount(value) })
  }

  useLayoutEffect(() => {
    if (caret.current === null || !input.current) return
    input.current.setSelectionRange(caret.current, caret.current)
    caret.current = null
  }, [editing])

  return (
    <InputGroup>
      {prefix && <InputGroupAddon>{prefix}</InputGroupAddon>}
      <InputGroupInput
        ref={input}
        id={id}
        type="text"
        inputMode="decimal"
        value={editing.text}
        placeholder={placeholder}
        aria-invalid={invalid}
        disabled={disabled}
        onBlur={() => {
          setEditing({ value, text: formatAmount(value) })
          onBlur?.()
        }}
        onChange={(event) => {
          const element = event.currentTarget
          const raw = element.value.replace(/,/g, "")
          if (!/^\d*(\.\d{0,2})?$/.test(raw)) return
          const next = Number(raw) || 0
          if (!Number.isFinite(next) || next > Number.MAX_SAFE_INTEGER) return
          const before = element.value.slice(0, element.selectionStart ?? 0)
          const count = before.replace(/,/g, "").length
          const formatted = groupAmount(raw)
          let position = 0
          let consumed = 0
          while (position < formatted.length && consumed < count) {
            if (formatted[position] !== ",") consumed++
            position++
          }
          caret.current = position
          setEditing({ value: next, text: formatted })
          onChange(next)
        }}
      />
      {suffix && <InputGroupAddon align="inline-end">{suffix}</InputGroupAddon>}
    </InputGroup>
  )
}
