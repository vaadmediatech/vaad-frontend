import { Skeleton } from "./skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"

export type TableSkeletonProps = { columns: string[]; rows?: number }

export function TableSkeleton({ columns, rows = 5 }: TableSkeletonProps) {
  return (
    <div role="status" aria-label="Loading table" className="w-full">
      <Table aria-hidden="true">
        <TableHeader className="bg-grey-20">
          <TableRow>
            {columns.map((label) => (
              <TableHead key={label}>{label}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rows }, (_, row) => (
            <TableRow key={row}>
              {columns.map((label, index) => (
                <TableCell key={label} className="py-5">
                  <Skeleton
                    className={
                      index === 1
                        ? "h-4 w-44 max-w-full"
                        : "h-4 w-20 max-w-full"
                    }
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
