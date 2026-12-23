"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@vaad/ui/components/accordion"
import { Minus, Plus } from "lucide-react"
import type { ReactNode } from "react"

export function FaqAccordion({
  items,
}: {
  items: { id: string; question: string; answer: ReactNode }[]
}) {
  return (
    <Accordion
      data-faq-accordion=""
      defaultValue={items[0] ? [items[0].id] : []}
    >
      {items.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger>
            {question}
            <span className="ml-auto shrink-0 text-primary" aria-hidden="true">
              <Plus className="size-5 group-aria-expanded/accordion-trigger:hidden" />
              <Minus className="hidden size-5 group-aria-expanded/accordion-trigger:block" />
            </span>
          </AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
