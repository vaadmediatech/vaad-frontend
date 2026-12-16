"use client"

import { useDebouncedValue } from "@tanstack/react-pacer"

/** Keep search input responsive while debouncing requests with React Pacer. */
export function useDebouncedSearch(value: string, wait = 300) {
  const [debounced] = useDebouncedValue(value, { wait })
  return debounced
}
