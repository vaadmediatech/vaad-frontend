"use client"

import { cn } from "cn"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "./button"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "./pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"

export type PaginationControlsProps = {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  pageSizes?: number[]
  className?: string
}

export function PaginationControls({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  pageSizes = [10, 20, 50],
  className,
}: PaginationControlsProps) {
  const count = Math.max(1, Math.ceil(total / pageSize))
  const current = Math.min(Math.max(1, page), count)
  const pages = Array.from({ length: count }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === count || Math.abs(n - current) <= 1
  )
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 text-sm",
        className
      )}
    >
      <p className="text-muted-foreground">
        Showing {total ? (current - 1) * pageSize + 1 : 0} to{" "}
        {Math.min(current * pageSize, total)} of {total} entries
      </p>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Previous page"
              disabled={current <= 1}
              onClick={() => onPageChange(current - 1)}
            >
              <ChevronLeftIcon />
            </Button>
          </PaginationItem>
          {pages.map((n, index) => (
            <PaginationItem key={n} className="flex items-center">
              {index > 0 && n - (pages[index - 1] ?? n) > 1 && (
                <PaginationEllipsis />
              )}
              <Button
                size="icon-lg"
                variant={n === current ? "default" : "ghost"}
                aria-current={n === current ? "page" : undefined}
                onClick={() => onPageChange(n)}
              >
                {n}
              </Button>
            </PaginationItem>
          ))}
          <PaginationItem>
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Next page"
              disabled={current >= count}
              onClick={() => onPageChange(current + 1)}
            >
              <ChevronRightIcon />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <div className="flex items-center gap-2">
        <span>Show</span>
        <Select
          value={String(pageSize)}
          onValueChange={(value) => {
            if (value) onPageSizeChange(Number(value))
          }}
        >
          <SelectTrigger aria-label="Entries per page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[...new Set([...pageSizes, pageSize])]
              .sort((a, b) => a - b)
              .map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        <span>entries</span>
      </div>
    </div>
  )
}
