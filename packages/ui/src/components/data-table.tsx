"use client"

import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  type PaginationState,
  type RowData,
  type SortingState,
  type Table as TableInstance,
  useTable,
} from "@tanstack/react-table"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import { cn } from "cn"
import { parseAsString, useQueryStates } from "nuqs"
import { type ReactNode, useState } from "react"

import { type PaginationOptions, usePagination } from "../hooks/use-pagination"
import { EmptyState, type EmptyStateProps } from "./empty-state"
import { PaginationControls } from "./pagination-controls"
import { SearchInput } from "./search-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"
import { type TableFeatures, tableFeaturesConfig } from "./table-features"

export type DataTableFilter = {
  id: string
  label: string
  allLabel?: string
  options: { label: string; value: string }[]
}

export type DataTableOptions<TData extends RowData> = PaginationOptions & {
  columns: ColumnDef<TableFeatures, TData>[]
  data: TData[]
  search?: {
    placeholder?: string
    key?: string
    debounceMs?: number
    maxLength?: number
  }
  filters?: DataTableFilter[]
  server?: { total: number }
}

export function useDataTable<TData extends RowData>({
  columns,
  data,
  search,
  filters = [],
  server,
  mode = "query",
  ...paginationOptions
}: DataTableOptions<TData>) {
  const pagination = usePagination({ ...paginationOptions, mode })
  const searchKey = search?.key ?? "search"
  const parsers = Object.fromEntries(
    [searchKey, ...filters.map((filter) => filter.id)].map((key) => [
      key,
      parseAsString,
    ])
  )
  const [query, setQuery] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const [local, setLocal] = useState<Record<string, string | null>>({})
  const [sorting, setSorting] = useState<SortingState>([])
  const values = mode === "query" ? query : local
  const searchValue = values[searchKey] ?? ""
  const debouncedSearch = useDebouncedSearch(searchValue, search?.debounceMs)
  // Server consumers use values for query keys and requests. The input stays immediate.
  const requestValues = server
    ? { ...values, [searchKey]: debouncedSearch || null }
    : values
  const columnFilters: ColumnFiltersState = filters.flatMap(({ id }) =>
    values[id] ? [{ id, value: values[id] }] : []
  )
  function update(key: string, value: string) {
    if (mode === "query") void setQuery({ [key]: value || null })
    else setLocal((previous) => ({ ...previous, [key]: value || null }))
    pagination.setPagination({ page: 1, pageSize: pagination.pageSize })
  }
  const pageState = {
    pageIndex: pagination.page - 1,
    pageSize: pagination.pageSize,
  }
  const table = useTable({
    features: tableFeaturesConfig,
    data,
    columns,
    state: {
      pagination: pageState,
      globalFilter: searchValue,
      columnFilters,
      sorting,
    },
    manualPagination: !!server,
    manualFiltering: !!server,
    manualSorting: !!server,
    rowCount: server?.total,
    onPaginationChange: (updater) => {
      const next: PaginationState =
        typeof updater === "function" ? updater(pageState) : updater
      pagination.setPagination({
        page: next.pageIndex + 1,
        pageSize: next.pageSize,
      })
    },
    onSortingChange: setSorting,
    autoResetPageIndex: false,
  })
  return {
    table,
    pagination,
    search,
    searchValue,
    sorting,
    setSorting,
    filters,
    values: requestValues,
    update,
    total: server?.total ?? table.getPrePaginatedRowModel().rows.length,
  }
}

export function DataTableToolbar({
  search,
  searchValue,
  filters,
  values,
  update,
  total,
  className,
  children,
}: Pick<
  ReturnType<typeof useDataTable>,
  "search" | "searchValue" | "filters" | "values" | "update" | "total"
> & { className?: string; children?: ReactNode }) {
  // Keep active controls available so users can clear a search or filter.
  const disabled =
    total === 0 && !searchValue && !filters.some((filter) => values[filter.id])
  return (
    <div className={cn("flex min-w-0 flex-wrap items-center gap-2", className)}>
      {search && (
        <SearchInput
          placeholder={search.placeholder}
          maxLength={search.maxLength}
          value={searchValue}
          disabled={disabled}
          onValueChange={(value) => update(search.key ?? "search", value)}
        />
      )}
      {filters.map((filter) => {
        const selected = filter.options.find(
          (option) => option.value === values[filter.id]
        )
        return (
          <Select
            key={filter.id}
            disabled={disabled}
            value={selected?.value ?? "all"}
            onValueChange={(value) => {
              const next = value === "all" ? "" : (value ?? "")
              if (next !== (selected?.value ?? "")) update(filter.id, next)
            }}
          >
            <SelectTrigger aria-label={filter.label}>
              <SelectValue>
                {selected?.label ?? filter.allLabel ?? "All"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{filter.allLabel ?? "All"}</SelectItem>
              {filter.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )
      })}
      {children}
    </div>
  )
}

export type DataTableBodyProps<TData extends RowData> = {
  table: TableInstance<TableFeatures, TData>
  emptyState?:
    | Pick<EmptyStateProps, "title" | "description" | "media" | "actions">
    | ReactNode
}

export function DataTableBody<TData extends RowData>({
  table,
  emptyState,
}: DataTableBodyProps<TData>) {
  const empty =
    emptyState == null ? (
      <EmptyState
        title="No results"
        description="There is no data to display."
      />
    ) : typeof emptyState === "object" &&
      !("$$typeof" in emptyState) &&
      "title" in emptyState ? (
      <EmptyState {...emptyState} />
    ) : (
      (emptyState as ReactNode)
    )

  if (!table.getRowModel().rows.length) return <>{empty}</>
  return (
    <Table>
      <TableHeader className="bg-grey-20">
        {table.getHeaderGroups().map((group) => (
          <TableRow key={group.id}>
            {group.headers.map((header) => (
              <TableHead key={header.id} colSpan={header.colSpan}>
                {!header.isPlaceholder &&
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={Math.max(1, table.getVisibleLeafColumns().length)}
              className="whitespace-normal"
            >
              {empty}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}

export function DataTableFooter({
  pagination,
  total,
}: Pick<ReturnType<typeof useDataTable>, "pagination" | "total">) {
  return (
    <PaginationControls
      {...pagination}
      total={total}
      onPageChange={(page) =>
        pagination.setPagination({ page, pageSize: pagination.pageSize })
      }
      onPageSizeChange={(pageSize) =>
        pagination.setPagination({ page: 1, pageSize })
      }
    />
  )
}

export function DataTable<TData extends RowData>(
  props: DataTableOptions<TData> & {
    title?: ReactNode
    emptyState?: DataTableBodyProps<TData>["emptyState"]
  }
) {
  const state = useDataTable(props)
  return (
    <div className="flex min-w-0 flex-col gap-4">
      {(props.title || props.search || props.filters?.length) && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          {props.title && (
            <h2 className="text-lg font-semibold">{props.title}</h2>
          )}
          <DataTableToolbar {...state} />
        </div>
      )}
      <DataTableBody table={state.table} emptyState={props.emptyState} />
      <DataTableFooter {...state} />
    </div>
  )
}
