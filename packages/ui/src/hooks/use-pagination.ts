"use client"

import { parseAsInteger, useQueryStates } from "nuqs"
import { useState } from "react"

export type PaginationValue = { page: number; pageSize: number }

export type PaginationOptions = {
  mode?: "query" | "local"
  defaultPageSize?: number
  pageKey?: string
  pageSizeKey?: string
}

/** Shares pagination state between tables, lists and other paged content. */
export function usePagination({
  mode = "query",
  defaultPageSize = 10,
  pageKey = "page",
  pageSizeKey = "limit",
}: PaginationOptions = {}) {
  const [query, setQuery] = useQueryStates(
    {
      [pageKey]: parseAsInteger.withDefault(1),
      [pageSizeKey]: parseAsInteger.withDefault(defaultPageSize),
    },
    { history: "replace", shallow: true }
  )
  const [local, setLocal] = useState<PaginationValue>({
    page: 1,
    pageSize: defaultPageSize,
  })
  const raw =
    mode === "query"
      ? {
          page: query[pageKey] ?? 1,
          pageSize: query[pageSizeKey] ?? defaultPageSize,
        }
      : local
  const value = {
    page: Math.max(1, raw.page),
    pageSize: raw.pageSize > 0 ? raw.pageSize : defaultPageSize,
  }
  function setPagination(next: PaginationValue) {
    const safe = {
      page: Math.max(1, Math.floor(next.page)),
      pageSize: Math.max(1, Math.floor(next.pageSize)),
    }
    if (mode === "local") setLocal(safe)
    else void setQuery({ [pageKey]: safe.page, [pageSizeKey]: safe.pageSize })
  }
  return { ...value, setPagination }
}
