import { ArrowLeftIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"

export function AuthFormHeader({
  title,
  description,
  backHref,
}: {
  title: string
  description: string
  backHref: Route
}) {
  return (
    <header className="mb-10">
      <Link
        href={backHref}
        aria-label="Back to login"
        className="mb-12 inline-flex rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeftIcon className="size-5" aria-hidden="true" />
      </Link>
      <h1 className="text-center text-heading-3 font-semibold tracking-tight">
        {title}
      </h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {description}
      </p>
    </header>
  )
}
