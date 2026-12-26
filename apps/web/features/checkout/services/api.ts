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
import type { SavedOrdersResponse } from "../types"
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

export async function submitCheckout(input: unknown) {
  const body = checkoutRequestSchema.parse(input)
  const { data } = await apiClient.post<Order>(checkoutEndpoints.initiate, body)
  return data
}

export async function getCheckoutOrder(input: string) {
  const id = orderIdSchema.parse(input)
  const { data } = await apiClient.get<Order>(checkoutEndpoints.order(id))
  return data
}

export async function getSavedOrders() {
  const { data } = await apiClient.get<SavedOrdersResponse>(
    checkoutEndpoints.saved
  )
  return data.orders
}

export async function payForOrder(input: string) {
  const id = orderIdSchema.parse(input)
  const { data } = await apiClient.post<PaymentLinkResponse>(
    checkoutEndpoints.pay(id)
  )
  return data
}

export async function verifyPayment(input: string) {
  const reference = z
    .string()
    .min(1)
    .max(200)
    .regex(/^[\w.-]+$/)
    .parse(input)
  const { data } = await apiClient.get<PaymentVerificationResponse>(
    checkoutEndpoints.verify,
    {
      params: { reference },
    }
  )
  return data
}
