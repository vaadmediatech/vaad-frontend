import type { ReactNode } from "react"

export type MarketingPageProps = {
  title: string
  description: string
  children?: ReactNode
}

/** Shared shell for public marketing pages. */
export function MarketingPage({
  title,
  description,
  children,
}: MarketingPageProps) {
  return (
    <main className="mx-auto min-h-[60vh] max-w-[1600px] px-6 py-16 md:px-12 md:py-24 lg:px-20">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold md:text-4xl">{title}</h1>
        <p className="mt-3 text-base text-muted-foreground">{description}</p>
      </header>
      {children && <div className="mt-10">{children}</div>}
    </main>
  )
}
