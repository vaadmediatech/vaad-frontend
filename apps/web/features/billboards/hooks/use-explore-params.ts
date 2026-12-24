"use client"

import {
  createParser,
  parseAsArrayOf,
  parseAsString,
  useQueryStates,
} from "nuqs"

const availabilityParser = createParser<"available" | "unavailable">({
  parse: (value) =>
    value === "available" || value === "unavailable" ? value : null,
  serialize: (value) => value,
})
const viewParser = createParser({
  parse: (value) =>
    value === "grid" ? "grid" : value === "list" ? "list" : null,
  serialize: (value) => value,
})
const priceParser = createParser({
  parse: (value) => (/^\d+-\d+$/.test(value) ? value : null),
  serialize: (value) => value,
})
const pageParser = createParser<number>({
  parse: (value) => {
    const page = Number(value)
    return Number.isInteger(page) && page >= 1 ? page : null
  },
  serialize: (value) => String(value),
})

export const exploreParsers = {
  media: parseAsString,
  product: parseAsString,
  city: parseAsString,
  state: parseAsArrayOf(parseAsString),
  landmark: parseAsArrayOf(parseAsString),
  price: parseAsArrayOf(priceParser),
  availability: parseAsArrayOf(availabilityParser),
  pageSize: createParser<number>({
    parse: (value) =>
      [8, 10, 20, 50].includes(Number(value)) ? Number(value) : null,
    serialize: String,
  }).withDefault(8),
  page: pageParser.withDefault(1),
  view: viewParser.withDefault("list"),
}

export function useExploreParams() {
  return useQueryStates(exploreParsers, { history: "push", shallow: true })
}
