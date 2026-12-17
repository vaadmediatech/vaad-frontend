import { Loading } from "@vaad/ui/components/loading"
import type { ComponentProps } from "react"

export type LogoutProgressProps = Omit<ComponentProps<typeof Loading>, "label">

export function LogoutProgress(props: LogoutProgressProps) {
  return <Loading variant="shimmer" {...props} label="Logging out…" />
}
