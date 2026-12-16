import { images } from "@vaad/assets/images"
import { cn } from "cn"
import Image from "next/image"
import type { ComponentProps, ReactNode } from "react"

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty"

export type EmptyStateProps = Omit<ComponentProps<typeof Empty>, "title"> & {
  title: ReactNode
  description?: ReactNode
  media?: ReactNode
  actions?: ReactNode
}

/** A ready-to-compose empty state; media, description and bottom content are optional. */
export function EmptyState({
  title,
  description,
  media = <Image src={images.emptyState} alt="" width={102} height={37} />,
  actions,
  children,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <Empty className={cn("gap-6 py-8", className)} {...props}>
      <EmptyHeader className="max-w-md gap-3">
        {media != null && (
          <EmptyMedia className="mb-3 max-w-full">{media}</EmptyMedia>
        )}
        <EmptyTitle className="text-base font-medium">{title}</EmptyTitle>
        {description != null && (
          <EmptyDescription>{description}</EmptyDescription>
        )}
      </EmptyHeader>
      {actions != null && <EmptyContent>{actions}</EmptyContent>}
      {children}
    </Empty>
  )
}
