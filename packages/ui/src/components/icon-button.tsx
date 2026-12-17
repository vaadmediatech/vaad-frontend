import type { ComponentProps, ReactNode } from "react"

import { Button } from "./button"

export type IconButtonProps = ComponentProps<typeof Button> & {
  icon: ReactNode
}

/** Compose an icon with a button label, or an accessible icon-only action. */
export function IconButton({ icon, children, ...props }: IconButtonProps) {
  return (
    <Button {...props}>
      <span data-icon="inline-start" aria-hidden="true" className="inline-flex">
        {icon}
      </span>
      {children}
    </Button>
  )
}
