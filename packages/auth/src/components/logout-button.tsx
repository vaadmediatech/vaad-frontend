"use client"

import { LoadingButton } from "@vaad/ui/components/loading-button"
import { LogOutIcon } from "lucide-react"
import type { ComponentProps } from "react"

export type LogoutButtonProps = Omit<
  ComponentProps<typeof LoadingButton>,
  "onClick"
> & {
  onLogout: () => void | Promise<void>
}

export function LogoutButton({
  onLogout,
  children,
  ...props
}: LogoutButtonProps) {
  return (
    <LoadingButton
      type="button"
      loadingText="Logging out…"
      {...props}
      onClick={() => void onLogout()}
    >
      {children ?? (
        <>
          <LogOutIcon aria-hidden="true" />
          Log out
        </>
      )}
    </LoadingButton>
  )
}
