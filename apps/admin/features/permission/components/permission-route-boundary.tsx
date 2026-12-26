"use client"

import { images } from "@vaad/assets/images"
import { Button } from "@vaad/ui/components/button"
import { SectionError } from "@vaad/ui/components/section-error"
import { ArrowLeftIcon } from "lucide-react"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import type { ReactNode } from "react"

import { getRoutePermission } from "../constants/route-permissions"
import { usePermission } from "../hooks/use-permission"

export function PermissionRouteBoundary({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const permission = usePermission()
  const requirement = getRoutePermission(pathname)

  // Keep the route rendering while profile permissions load in the background.
  // Once resolved, the same boundary replaces restricted content if access fails.
  if (permission.isPending) return children
  if (permission.isError) {
    return (
      <>
        {children}
        <SectionError onRetry={() => void permission.refetch()} />
      </>
    )
  }

  if (requirement === null) return children

  if (!requirement || !permission.can(requirement)) {
    return (
      <section className="flex min-h-[min(70dvh,48rem)] flex-col items-center justify-center px-5 py-12 text-center">
        <Image
          src={images.accessRestricted}
          alt=""
          priority
          className="h-auto w-full max-w-sm"
        />
        <div className="mt-5 max-w-lg">
          <p className="text-sm font-medium text-primary">Access restricted</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            You don’t have access to this page
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
            Your account doesn’t have permission to view this page. Contact an
            administrator if you think you should have access.
          </p>
        </div>
        <Button
          className="mt-6"
          variant="outline"
          onClick={() => router.back()}
        >
          <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
          Go back
        </Button>
      </section>
    )
  }

  return children
}
