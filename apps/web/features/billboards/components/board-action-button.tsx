import type { PublicBoard } from "@vaad/billboards"
import { Button } from "@vaad/ui/components/button"

export function BoardActionButton({
  status,
}: {
  status: PublicBoard["status"]
}) {
  return <Button>{status === "available" ? "Book now" : "View"}</Button>
}
