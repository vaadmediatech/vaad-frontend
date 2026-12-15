import { BackLink } from "@vaad/ui/components/back-link"
import type { Route } from "next"

export function AuthFormHeader({
  title,
  description,
  backHref,
}: {
  title: string
  description: string
  backHref?: Route
}) {
  return (
    <header className="mb-10">
      {backHref && (
        <BackLink
          href={backHref}
          aria-label="Back to login"
          className="mb-12"
        />
      )}
      <h1 className="text-center text-heading-3 font-semibold tracking-tight">
        {title}
      </h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {description}
      </p>
    </header>
  )
}
