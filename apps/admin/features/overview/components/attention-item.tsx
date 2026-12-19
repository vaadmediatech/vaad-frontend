import { formatNumber } from "@vaad/lib"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@vaad/ui/components/item"
import {
  ChevronRightIcon,
  ClipboardCheckIcon,
  CreditCardIcon,
  WalletIcon,
} from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import type { AttentionItem as AttentionItemData } from "../types"

const definitions = {
  PENDING_BOOKINGS: {
    label: "booking requests pending",
    description: "Review new requests and check board availability.",
    href: adminRoutes.bookings,
    icon: CreditCardIcon,
  },
  PAYMENTS_AWAITING_VERIFICATION: {
    label: "payments awaiting verification",
    description: "Review payments waiting for verification.",
    href: adminRoutes.revenue,
    icon: WalletIcon,
  },
  BOARD_APPROVALS: {
    label: "board approvals pending",
    description: "Review submitted boards awaiting approval.",
    href: adminRoutes.boards,
    icon: ClipboardCheckIcon,
  },
} as const
export type AttentionItemProps = { item: AttentionItemData }
export function AttentionItem({ item }: AttentionItemProps) {
  const definition = Object.hasOwn(definitions, item.type)
    ? definitions[item.type]
    : undefined
  if (!definition) return null
  const Icon = definition.icon
  return (
    <Item size="sm" role="listitem" render={<Link href={definition.href} />}>
      <ItemMedia variant="icon">
        <Icon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          {formatNumber(item.count)} {definition.label}
        </ItemTitle>
        <ItemDescription>{definition.description}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon
          aria-hidden="true"
          className="size-4 text-muted-foreground"
        />
      </ItemActions>
    </Item>
  )
}
