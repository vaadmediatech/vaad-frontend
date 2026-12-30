import { formatDate } from "@vaad/lib"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@vaad/ui/components/item"
import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import type { CustomerDashboardActivity } from "../types"

export function RecentActivityItem({
  activity,
}: {
  activity: CustomerDashboardActivity
}) {
  const href =
    activity.category === "PAYMENTS"
      ? "/dashboard/transactions"
      : "/dashboard/bookings"

  return (
    <Item
      render={<Link href={href} />}
      size="comfortable"
      className="justify-between"
    >
      <ItemContent>
        <ItemTitle>{activity.title}</ItemTitle>
        <ItemDescription>{activity.message}</ItemDescription>
        <p className="text-xs text-muted-foreground">
          {formatDate(activity.createdAt)}
        </p>
      </ItemContent>
      <ArrowRightIcon
        className="size-4 text-muted-foreground"
        aria-hidden="true"
      />
    </Item>
  )
}
