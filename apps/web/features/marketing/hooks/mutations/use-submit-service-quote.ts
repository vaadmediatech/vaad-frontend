"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { submitServiceQuote } from "../../services/actions/submit-service-quote"

export function useSubmitServiceQuote() {
  return useMutation({
    mutationFn: submitServiceQuote,
    onSuccess: () => toast.success("Your quote request has been sent."),
    onError: () =>
      toast.error("Couldn’t send your quote request. Please try again."),
  })
}
