import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import { ChevronDownIcon, ChevronUpIcon, type LucideIcon } from "lucide-react"

function Accordion({
  className,
  variant = "default",
  ...props
}: AccordionPrimitive.Root.Props & { variant?: "default" | "cards" }) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn(
        "flex w-full flex-col",
        variant === "cards" && "gap-4",
        className
      )}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  variant = "default",
  ...props
}: AccordionPrimitive.Item.Props & {
  variant?: "default" | "card" | "filter"
}) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "not-last:border-b",
        variant === "card" && "rounded-2xl border-0 bg-muted px-5 shadow-sm",
        variant === "filter" &&
          "overflow-hidden rounded-md border bg-background",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  icons = [ChevronDownIcon, ChevronUpIcon],
  variant = "default",
  ...props
}: AccordionPrimitive.Trigger.Props & {
  icons?: [LucideIcon, LucideIcon]
  variant?: "default" | "card" | "filter"
}) {
  const [ClosedIcon, OpenIcon] = icons
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          variant === "card" &&
            "items-center gap-4 rounded-none py-4 text-base font-normal no-underline hover:no-underline **:data-[slot=accordion-trigger-icon]:ml-0 **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-primary data-[state=open]:font-semibold",
          variant === "filter" &&
            "items-center rounded-none border-b border-border bg-muted/40 px-3 py-2.5 text-sm font-semibold",
          className
        )}
        {...props}
      >
        {children}
        <ClosedIcon
          data-slot="accordion-trigger-icon"
          className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
        />
        <OpenIcon
          data-slot="accordion-trigger-icon"
          className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  variant = "default",
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props & { variant?: "default" | "filter" }) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "h-(--accordion-panel-height) pt-0 pb-2.5 data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          variant === "filter" && "px-3 py-2",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
