import notFoundImage from "@vaad/assets/images/404.png"
import errorImage from "@vaad/assets/images/error.svg"
import type { Route } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import { Button, buttonVariants } from "./button"

function FallbackPage({
  illustration,
  title,
  children,
  actions,
}: {
  illustration: ReactNode
  title: string
  children: ReactNode
  actions: ReactNode
}) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-5 py-12 text-center text-foreground">
      {illustration}
      <h1 className="mt-6 text-2xl font-semibold text-balance sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-pretty text-muted-foreground">
        {children}
      </p>
      <div className="mt-6 flex w-full max-w-sm flex-col justify-center gap-3 sm:flex-row">
        {actions}
      </div>
    </main>
  )
}

export function NotFoundPage({
  homeHref = "/",
}: {
  homeHref?: Route
} = {}) {
  return (
    <FallbackPage
      illustration={
        <Link
          href={homeHref}
          aria-label="404 — Back to home"
          className="w-full max-w-lg rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={notFoundImage}
            alt=""
            priority
            className="h-auto w-full"
          />
        </Link>
      }
      title="Oops! Something is wrong"
      actions={
        <Link href={homeHref} className={buttonVariants()}>
          Go back to home
        </Link>
      }
    >
      We couldn’t find the page you’re looking for. It may have moved or the
      link may be incorrect.
    </FallbackPage>
  )
}

export type ErrorPageProps = { retry: () => void; homeHref?: Route }

export function ErrorPage({ retry, homeHref = "/" }: ErrorPageProps) {
  return (
    <FallbackPage
      illustration={
        <button
          type="button"
          onClick={() => retry()}
          aria-label="Try again"
          className="w-full max-w-lg rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={errorImage}
            alt=""
            unoptimized
            className="h-auto w-full"
          />
        </button>
      }
      title="Something went wrong"
      actions={
        <>
          <Button onClick={() => retry()}>Try again</Button>
          <Link
            href={homeHref}
            className={buttonVariants({ variant: "outline" })}
          >
            Go back to home
          </Link>
        </>
      }
    >
      We couldn’t load this page. Try again or return to the home page.
    </FallbackPage>
  )
}
