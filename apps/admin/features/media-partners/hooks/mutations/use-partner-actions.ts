"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import { useRouter } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"

import { partnerKeys } from "../../constants/queries"
import {
  deletePartner,
  reactivatePartner,
  reviewPartnerDocument,
  suspendPartner,
  verifyPartner,
} from "../../services/api"
import type { PartnerDocumentKind, PartnerDocumentReview } from "../../types"

export function usePartnerActions(id: string) {
  const client = useQueryClient()
  const router = useRouter()

  function refresh() {
    void client.invalidateQueries({
      queryKey: ["media-partners", "registration"],
    })
    void client.invalidateQueries({ queryKey: ["media-partners", "list"] })
    void client.invalidateQueries({ queryKey: partnerKeys.stats })
  }
  const review = useMutation({
    mutationFn: (input: {
      kind: PartnerDocumentKind
      review: PartnerDocumentReview
    }) => reviewPartnerDocument(id, input.kind, input.review),
    onSuccess: () => {
      toast.success("Document review saved.")
      refresh()
    },
  })
  const verify = useMutation({
    mutationFn: (input: { status: "APPROVED" | "REJECTED"; note?: string }) =>
      verifyPartner(id, input),
    onSuccess: () => {
      toast.success("Application review saved.")
      refresh()
    },
  })
  const suspend = useMutation({
    mutationFn: (input: { reason: string; note?: string }) =>
      suspendPartner(id, input),
    onSuccess: () => {
      toast.success("Partner suspended.")
      refresh()
    },
  })
  const reactivate = useMutation({
    mutationFn: () => reactivatePartner(id),
    onSuccess: () => {
      toast.success("Partner reactivated.")
      refresh()
    },
  })
  const remove = useMutation({
    mutationFn: (input: { reason: string; note?: string }) =>
      deletePartner(id, input),
    onSuccess: () => {
      toast.success("Partner deleted.")
      router.replace(adminRoutes.mediaPartners)
      void client.invalidateQueries({ queryKey: ["media-partners", "list"] })
      void client.invalidateQueries({ queryKey: partnerKeys.stats })
    },
  })
  return { review, verify, suspend, reactivate, remove }
}
