import { downloadBlob } from "@vaad/lib"

import { apiClient } from "@/lib/api"

import type { PaymentInvoice } from "../types"
import { paymentEndpoints } from "./endpoints"

export async function getPaymentInvoice(orderId: string) {
  const { data } = await apiClient.get<PaymentInvoice>(
    paymentEndpoints.invoice(orderId)
  )
  return data
}

export async function downloadPaymentInvoice(orderId: string) {
  const { data } = await apiClient.get<Blob>(
    paymentEndpoints.invoicePdf(orderId),
    { responseType: "blob" }
  )
  return data
}

export function savePaymentInvoice(invoice: PaymentInvoice, pdf: Blob) {
  downloadBlob(pdf, `${invoice.invoiceNumber}.pdf`)
}
