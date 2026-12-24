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
    <Accordion variant="cards" defaultValue={items[0] ? [items[0].id] : []}>
      {items.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id} variant="card">
          <AccordionTrigger icons={[Plus, Minus]} variant="card">
            {question}
          </AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
