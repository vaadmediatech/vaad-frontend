"use client"

import { parseDate } from "@vaad/lib"
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"

const parsers = {
  watchPage: parseAsInteger.withDefault(1),
  watchLimit: parseAsInteger.withDefault(10),
  watchSearch: parseAsString.withDefault(""),
  watchBoard: parseAsString,
  watchState: parseAsString,
  watchCity: parseAsString,
  watchFrom: parseAsString,
  watchTo: parseAsString,
}

export function useWatchBoardFilterState() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  return { values, setValues }
}

export function parseWatchDate(value: string | null) {
  return value ? parseDate(value) : undefined
}
