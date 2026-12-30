import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@vaad/ui/components/breadcrumb"
import type { Route } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

export function CheckoutLayout({
  title,
  previousHref = "/cart",
  previousLabel = "Cart",
  children,
}: {
  title: string
  previousHref?: Route
  previousLabel?: string
  children: ReactNode
}) {
  return (
    <main className="mx-auto min-h-[65vh] max-w-[1600px] px-6 py-10 md:px-12 lg:px-20">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>
              Outdoor Advertising
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={previousHref} />}>
              {previousLabel}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {children}
    </main>
  )
}
