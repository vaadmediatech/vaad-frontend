"use client"

import { z } from "zod"

import { apiClient } from "@/lib/api"

import {
  type BookingSummary,
  checkoutRequestSchema,
  type Order,
  orderIdSchema,
  orderItemSchema,
  type PaymentLinkResponse,
  type PaymentVerificationResponse,
} from "../schemas/checkout"
import type { PaymentReturnUrls, SavedOrdersResponse } from "../types"
import { checkoutEndpoints } from "./endpoints/checkout"

export async function getBookingSummary(input: unknown) {
  const orderItems = z.array(orderItemSchema).min(1).parse(input)
  const { data } = await apiClient.post<BookingSummary>(
    checkoutEndpoints.summary,
    {
      orderItems,
    }
  )
  return data
}

export async function submitCheckout(
  input: unknown,
  urls: PaymentReturnUrls = {}
) {
  const body = checkoutRequestSchema.parse(input)
  const { data } = await apiClient.post<Order>(checkoutEndpoints.initiate, {
    ...body,
    redirect_url: urls.redirectUrl,
    cancel_url: urls.cancelUrl,
  })
  return data
}

export async function getCheckoutOrder(input: string) {
  const { data } = await apiClient.get<Order>(checkoutEndpoints.order(input))
  return data
}

export async function getSavedOrders() {
  const { data } = await apiClient.get<SavedOrdersResponse>(
    checkoutEndpoints.saved
  )
  return data.orders
}

export async function payForOrder(input: string, urls: PaymentReturnUrls = {}) {
  const id = orderIdSchema.parse(input)
  const { data } = await apiClient.post<PaymentLinkResponse>(
    checkoutEndpoints.pay(id),
    {
      redirect_url: urls.redirectUrl,
      cancel_url: urls.cancelUrl,
    }
  )
  return data
}

export async function verifyPayment(input: string) {
  const { data } = await apiClient.get<PaymentVerificationResponse>(
    checkoutEndpoints.verify,
    {
      params: { reference: input },
    }
  )
  return data
}
