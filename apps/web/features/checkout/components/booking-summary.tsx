"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@vaad/ui/components/accordion"

import { dateLabel, money, type SummaryRow } from "../utils/format"

export function BookingSummary({
  rows,
  collapsible = false,
}: {
  rows: SummaryRow[]
  collapsible?: boolean
}) {
  const list = (
    <div className="divide-y divide-border">
      {rows.map((row, index) => (
        <div
          key={index}
          className="flex items-start justify-between gap-3 py-3"
        >
          <div>
            <p className="font-medium">{row.name}</p>
            <p className="text-sm text-muted-foreground">
              Duration: {row.durationInMonths}{" "}
              {row.durationInMonths === 1 ? "month" : "months"} ·{" "}
              {dateLabel(row.startDate)} – {dateLabel(row.endDate)}
            </p>
          </div>
          <span className="shrink-0 font-semibold">{money(row.amount)}</span>
        </div>
      ))}
    </div>
  )
  const heading = (
    <span className="flex items-center gap-3 text-lg font-semibold">
      Booking Summary
      {collapsible && (
        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
          {rows.length}
        </span>
      )}
    </span>
  )
  return (
    <section>
      {collapsible ? (
        <div className="rounded-xl border border-border p-5 sm:p-6">
          <Accordion>
            <AccordionItem value="summary">
              <AccordionTrigger>{heading}</AccordionTrigger>
              <AccordionContent>{list}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ) : (
        <>
          <h2>{heading}</h2>
          {list}
        </>
      )}
    </section>
  )
}

export function PaymentBreakdown({
  subtotal,
  serviceFee,
  vat,
  total,
}: {
  subtotal: number
  serviceFee: number
  vat: number
  total: number
}) {
  return (
    <dl className="space-y-3 text-sm">
      {[
        ["Subtotal", subtotal],
        ["Service fee", serviceFee],
        ["VAT", vat],
        ["Total", total],
      ].map(([label, value]) => (
        <div
          key={label}
          className={`flex justify-between gap-3 ${label === "Total" ? "border-t border-border pt-3 font-semibold text-foreground" : "text-muted-foreground"}`}
        >
          <dt>{label}</dt>
          <dd>{money(Number(value))}</dd>
        </div>
      ))}
    </dl>
  )
}
