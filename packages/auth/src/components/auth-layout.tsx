import { cn } from "@vaad/ui/lib/utils"
import Image from "next/image"

import { authImages } from "../assets/images"
import type { AuthLayoutProps } from "../types/login"

export function AuthLayout({
  children,
  image = authImages.login,
  variant = "page",
}: AuthLayoutProps) {
  const Layout = variant === "page" ? "main" : "div"

  return (
    <Layout
      className={cn(
        "grid min-w-0 bg-background p-4 sm:p-6 lg:grid-cols-2 lg:gap-6",
        variant === "page" ? "min-h-svh" : "py-6 sm:py-10 lg:py-6"
      )}
    >
      <div
        className={cn(
          "relative hidden min-w-0 overflow-hidden rounded-3xl lg:block",
          variant === "page"
            ? "lg:min-h-[calc(100svh-3rem)]"
            : "aspect-[7/9] self-center"
        )}
      >
        <Image
          src={image}
          alt=""
          fill
          preload={variant === "page"}
          placeholder={typeof image === "string" ? "empty" : "blur"}
          blurDataURL={
            typeof image === "string" ? undefined : image.blurDataURL
          }
          sizes="(min-width: 1024px) 50vw, 1px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center px-2 py-4 sm:px-8 lg:py-8">
        {children}
      </div>
    </Layout>
  )
}
