import type { ComponentProps, ReactNode } from "react"

import { Button } from "./button"
import { Spinner } from "./spinner"

export type LoadingButtonProps = ComponentProps<typeof Button> & {
  pending?: boolean
  loadingText?: ReactNode
}

export function LoadingButton({
  pending = false,
  loadingText,
  disabled,
  children,
  ...props
}: LoadingButtonProps) {
  return (
    <Button {...props} disabled={disabled || pending} aria-busy={pending}>
      {pending && <Spinner data-icon="inline-start" aria-hidden="true" />}
      {pending ? (
        <span className="shimmer [&_svg]:hidden">
          {loadingText ?? children}
        </span>
      ) : (
        children
      )}
    </Button>
  )
}
