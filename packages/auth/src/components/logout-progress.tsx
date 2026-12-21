"use client"

import { Loading } from "@vaad/ui/components/loading"
import { Logo } from "@vaad/ui/components/logo"

export type LogoutProgressProps = {
  active?: boolean
  className?: string
}

export function LogoutProgress({
  active = true,
  className,
}: LogoutProgressProps) {
  return (
    <div
      aria-hidden={!active}
      className={`fixed inset-0 z-[1500] bg-background transition-opacity duration-300 ease-out motion-reduce:transition-none ${active ? "opacity-100" : "pointer-events-none opacity-0"} ${className ?? ""}`}
    >
      <Logo className="absolute top-6 left-6 h-8 md:top-8 md:left-8" />
      <div className="flex size-full items-center justify-center">
        <Loading variant="default" label="Logging out…" />
      </div>
    </div>
  )
}
