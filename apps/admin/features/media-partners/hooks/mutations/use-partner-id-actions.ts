"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { partnerIdKeys } from "../../constants/partner-id-queries"
import type {
  CreatePartnerIdInput,
  UpdatePartnerIdInput,
} from "../../schemas/partner-id"
import {
  assignPartnerId,
  createPartnerId,
  deletePartnerId,
  unassignPartnerId,
  updatePartnerId,
} from "../../services/api/partner-ids"

function useInvalidatePartnerIdQueries() {
  const client = useQueryClient()
  return async function invalidatePartnerIdQueries() {
    await Promise.all([
      client.invalidateQueries({ queryKey: partnerIdKeys.all }),
      client.invalidateQueries({ queryKey: ["media-partners"] }),
    ])
  }
}

export function useCreatePartnerId() {
  const invalidate = useInvalidatePartnerIdQueries()
  return useMutation({
    mutationFn: (input: CreatePartnerIdInput) => createPartnerId(input),
    onSuccess: async () => {
      await invalidate()
      toast.success("Partner ID created.")
    },
    onError: () =>
      toast.error("Unable to create Partner ID. Please try again."),
  })
}

export function useUpdatePartnerId(id: string) {
  const invalidate = useInvalidatePartnerIdQueries()
  return useMutation({
    mutationFn: (input: UpdatePartnerIdInput) => updatePartnerId(id, input),
    onSuccess: async () => {
      await invalidate()
      toast.success("Partner ID updated.")
    },
    onError: () =>
      toast.error("Unable to update Partner ID. Please try again."),
  })
}

export function useAssignPartnerId(id: string) {
  const invalidate = useInvalidatePartnerIdQueries()
  return useMutation({
    mutationFn: (mediaPartnerId: string) => assignPartnerId(id, mediaPartnerId),
    onSuccess: async () => {
      await invalidate()
      toast.success("Partner assigned to ID.")
    },
    onError: () => toast.error("Unable to assign this Partner ID."),
  })
}

export function useUnassignPartnerId(id: string) {
  const invalidate = useInvalidatePartnerIdQueries()
  return useMutation({
    mutationFn: () => unassignPartnerId(id),
    onSuccess: async () => {
      await invalidate()
      toast.success("Partner ID unassigned.")
    },
    onError: () => toast.error("Unable to unassign this Partner ID."),
  })
}

export function useDeletePartnerId(id: string) {
  const invalidate = useInvalidatePartnerIdQueries()
  return useMutation({
    mutationFn: (reassignTo?: string) => deletePartnerId(id, reassignTo),
    onSuccess: async () => {
      await invalidate()
      toast.success("Partner ID deleted.")
    },
    onError: () => toast.error("Unable to delete this Partner ID."),
  })
}
