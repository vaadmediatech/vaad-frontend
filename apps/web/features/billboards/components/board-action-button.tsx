import type { PublicBoard } from "@vaad/billboards"
import { buttonVariants } from "@vaad/ui/components/button"
import { Route } from "next"
import Link from "next/link"

export function BoardActionButton({
  status,
  path,
}: {
  status: PublicBoard["status"]
  path?: Route
}) {
  return (
    <Link className={buttonVariants({})} href={path ?? "/billboards"}>
      {status === "available" ? "Book now" : "View"}
    </Link>
  )
}
