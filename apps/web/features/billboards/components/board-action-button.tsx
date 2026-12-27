import { buttonVariants } from "@vaad/ui/components/button"
import Link from "next/link"

import type { BoardActionButtonProps } from "../types"

export function BoardActionButton({ status, path }: BoardActionButtonProps) {
  return (
    <Link className={buttonVariants({})} href={path ?? "/billboards"}>
      {status === "available" ? "Book now" : "View"}
    </Link>
  )
}
