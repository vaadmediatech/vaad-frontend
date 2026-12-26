import notFoundImage from "@vaad/assets/images/404.png"
import type { Route } from "next"
import Image from "next/image"
import Link from "next/link"

import { Button } from "./button"
import { buttonVariants } from "./button"
import { EmptyState } from "./empty-state"

export type SectionErrorProps = {
  isNotFound?: boolean
  entityName?: string
  backHref?: Route
  backLabel?: string
  onRetry: () => void
}

export function SectionError({
  isNotFound = false,
  entityName = "Record",
  backHref,
  backLabel = "Back to list",
  onRetry,
}: SectionErrorProps) {
  if (isNotFound) {
    return (
      <EmptyState
        media={
          <Image
            src={notFoundImage}
            alt=""
            unoptimized
            className="h-auto w-28"
          />
        }
        title={`${entityName} not found`}
        description={`This ${entityName.toLowerCase()} may have been deleted or is no longer available.`}
        className="py-4"
        actions={
          backHref ? (
            <Link
              className={buttonVariants({ variant: "outline" })}
              href={backHref}
            >
              {backLabel}
            </Link>
          ) : undefined
        }
      />
    )
  }

  return (
    <EmptyState
      media={null}
      title="We couldn’t load this section"
      description="Please try again."
      actions={
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      }
    />
  )
}
