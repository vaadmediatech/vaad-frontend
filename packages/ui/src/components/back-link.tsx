import { ArrowLeftIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import type { ComponentProps } from "react"

import { buttonVariants } from "./button"

export type BackLinkProps<T extends string = string> = Omit<
  ComponentProps<typeof Link>,
  "href" | "children"
> & { href: Route<T> }

export function BackLink<T extends string>({
  href,
  className,
  "aria-label": label = "Go back",
  ...props
}: BackLinkProps<T>) {
  return (
    <Link
      {...props}
      href={href}
      aria-label={label}
      className={buttonVariants({ variant: "ghost", size: "icon", className })}
    >
      <ArrowLeftIcon aria-hidden="true" />
    </Link>
  )
}
