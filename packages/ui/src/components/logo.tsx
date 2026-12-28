import { brandIcons } from "@vaad/assets/icons"
import { cn } from "cn"
import type { Route } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ComponentProps } from "react"

const logoVariants = {
  dark: brandIcons.logoDark,
  white: brandIcons.logoWhite,
  icon: brandIcons.logoIcon,
} as const

export type LogoProps<T extends string = string> = Omit<
  ComponentProps<typeof Image>,
  "src" | "alt"
> & {
  variant?: keyof typeof logoVariants
  alt?: string
  href?: Route<T>
}

export function Logo<T extends string>({
  variant = "dark",
  alt = "VAAD",
  className,
  href,
  ...props
}: LogoProps<T>) {
  const logo = (
    <Image
      {...props}
      src={logoVariants[variant]}
      alt={alt}
      data-slot="logo"
      data-variant={variant}
      className={cn("h-8 w-auto shrink-0", className)}
    />
  )
  return href ? (
    <Link
      href={href}
      className="inline-flex w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {logo}
    </Link>
  ) : (
    logo
  )
}
