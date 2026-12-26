import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { Separator } from "@vaad/ui/components/separator"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "*:data-slot:rounded-r-none [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
        vertical:
          "flex-col *:data-slot:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
      },
      shape: {
        default: "",
        pill: "rounded-full border border-border",
      },
    },
    compoundVariants: [
      {
        orientation: "horizontal",
        shape: "default",
        class: "[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg!",
      },
      {
        orientation: "vertical",
        shape: "default",
        class: "[&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg!",
      },
      {
        orientation: "horizontal",
        shape: "pill",
        class:
          "items-center [&>[data-slot]]:rounded-full! [&>[data-slot]]:border-0!",
      },
    ],
    defaultVariants: {
      orientation: "horizontal",
      shape: "default",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  shape,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation, shape }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  render,
  variant = "default",
  ...props
}: useRender.ComponentProps<"div"> & {
  variant?: "default" | "plain"
}) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-2 rounded-lg px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
          variant === "default" && "border bg-muted",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  })
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
