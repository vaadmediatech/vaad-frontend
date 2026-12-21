"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import { useRouter } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"

import { customerKeys } from "../../constants/queries"
import {
  deactivateCustomer,
  deleteCustomer,
  reactivateCustomer,
  updateCustomer,
} from "../../services/api"
import type { DeactivateCustomerInput, UpdateCustomerInput } from "../../types"

export function useUpdateCustomer(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateCustomerInput) => updateCustomer(id, input),
    onSuccess: () => {
      toast.success("Customer details updated.")
      void client.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}

export function useDeactivateCustomer(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: DeactivateCustomerInput) =>
      deactivateCustomer(id, input),
    onSuccess: () => {
      toast.success("Customer account deactivated.")
      void client.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}

export function useReactivateCustomer(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: () => reactivateCustomer(id),
    onSuccess: () => {
      toast.success("Customer account reactivated.")
      void client.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}

export function useDeleteCustomer(id: string) {
  const client = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationFn: () => deleteCustomer(id),
    onSuccess: () => {
      toast.success("Customer deleted.")
      router.replace(adminRoutes.customers)
      void client.invalidateQueries({
        queryKey: customerKeys.all,
        refetchType: "none",
      })
      client.removeQueries({ queryKey: customerKeys.detail(id) })
    },
  })
}
