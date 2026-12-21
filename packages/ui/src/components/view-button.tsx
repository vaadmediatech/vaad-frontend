import { EyeIcon } from "lucide-react"
import type { ComponentProps } from "react"

import { Button } from "./button"

export type ViewButtonProps = Omit<
  ComponentProps<typeof Button>,
  "children" | "variant" | "size" | "aria-label"
> & { "aria-label": string }

/** An accessible icon button for opening a view or preview. */
export function ViewButton(props: ViewButtonProps) {
  return (
    <Button variant="ghost" size="icon-sm" {...props}>
      <EyeIcon aria-hidden="true" />
    </Button>
  )
}
