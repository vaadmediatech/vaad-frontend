"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { joinNewsletter } from "../../services/join-newsletter"

export function useJoinNewsletter() {
  return useMutation({
    mutationFn: joinNewsletter,
    onSuccess: () => toast.success("You’re subscribed to the newsletter."),
    onError: () => toast.error("Couldn’t subscribe. Please try again."),
  })
}
