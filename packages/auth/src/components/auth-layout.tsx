import Image from "next/image"

import { authImages } from "../assets/images"
import type { AuthLayoutProps } from "../types/login"

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-svh bg-background p-5 sm:p-6 lg:grid-cols-2 lg:gap-8">
      <div className="relative hidden h-[calc(100svh-3rem)] min-w-0 overflow-hidden lg:block">
        <Image
          src={authImages.login}
          alt="Welcome to the VAAD Admin Dashboard. Manage billboard inventory, bookings, campaigns and transactions from one place."
          fill
          preload
          placeholder="blur"
          blurDataURL={authImages.login.blurDataURL}
          sizes="(min-width: 1024px) 50vw, 1px"
          className="rounded-3xl object-contain"
        />
      </div>
      <section className="flex min-w-0 flex-col items-center justify-center px-1 py-12 sm:px-8 lg:py-8">
        {children}
      </section>
    </main>
  )
}
