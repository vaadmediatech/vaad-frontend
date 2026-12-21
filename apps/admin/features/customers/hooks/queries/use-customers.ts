"use client"

import { useQuery } from "@tanstack/react-query"

import { customerKeys } from "../../constants/queries"
import {
  getCustomerBookings,
  getCustomerDetails,
  getCustomerPayments,
  getCustomerReasons,
  getCustomers,
  getCustomerSignups,
  getCustomerStats,
} from "../../services/api"
import type { CustomerParams, CustomerPeriod } from "../../types"

export function useCustomers(params: CustomerParams) {
  return useQuery({
    queryKey: customerKeys.list(params),
    queryFn: () => getCustomers(params),
  })
}

export function useCustomerStats() {
  return useQuery({ queryKey: customerKeys.stats, queryFn: getCustomerStats })
}

export function useCustomerSignups(period: CustomerPeriod) {
  return useQuery({
    queryKey: customerKeys.signups(period),
    queryFn: () => getCustomerSignups(period),
  })
}

export function useCustomerDetails(id: string) {
  return useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => getCustomerDetails(id),
    enabled: !!id,
  })
}

export function useCustomerBookings(id: string, page: number, limit: number) {
  return useQuery({
    queryKey: customerKeys.bookings(id, page, limit),
    queryFn: () => getCustomerBookings(id, { page, limit }),
    enabled: !!id,
  })
}

export function useCustomerPayments(id: string, page: number, limit: number) {
  return useQuery({
    queryKey: customerKeys.payments(id, page, limit),
    queryFn: () => getCustomerPayments(id, { page, limit }),
    enabled: !!id,
  })
}

export function useCustomerReasons(enabled: boolean) {
  return useQuery({
    queryKey: customerKeys.reasons,
    queryFn: getCustomerReasons,
    enabled,
  })
}
