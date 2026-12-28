"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { submitArconVetting } from "../../services/actions/submit-arcon-vetting"

export function useSubmitArconVetting() {
  return useMutation({
    mutationFn: submitArconVetting,
    onSuccess: () => toast.success("Your ARCON vetting request has been sent."),
    onError: () =>
      toast.error("Couldn’t send your ARCON request. Please try again."),
  })
}
