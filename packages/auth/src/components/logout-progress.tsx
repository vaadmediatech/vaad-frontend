import { Loading } from "@vaad/ui/components/loading"
import type { ComponentProps } from "react"

export type LogoutProgressProps = Omit<ComponentProps<typeof Loading>, "label">

export function LogoutProgress(props: LogoutProgressProps) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loading variant="shimmer" {...props} label="Logging out…" />
    </div>
  )
}
