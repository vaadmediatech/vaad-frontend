"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { Field, FieldError, FieldLabel } from "@vaad/ui/components/field"
import { Input } from "@vaad/ui/components/input"
import { useId } from "react"
import { useForm } from "react-hook-form"

import { useJoinNewsletter } from "../hooks/mutations/use-join-newsletter"
import {
  type JoinNewsletter,
  joinNewsletterSchema,
} from "../schemas/join-newsletter"

export function NewsletterForm() {
  const id = useId()
  const form = useForm<JoinNewsletter>({
    resolver: zodResolver(joinNewsletterSchema),
    defaultValues: { email: "" },
  })
  const join = useJoinNewsletter()

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) =>
        join.mutate(values, { onSuccess: () => form.reset() })
      )}
    >
      <Field data-invalid={!!form.formState.errors.email}>
        <FieldLabel htmlFor={id} className="sr-only">
          Email address
        </FieldLabel>
        <div className="flex gap-2">
          <Input
            id={id}
            type="email"
            autoComplete="email"
            placeholder="Email address"
            aria-invalid={!!form.formState.errors.email}
            disabled={join.isPending}
            {...form.register("email")}
          />
          <Button type="submit" disabled={join.isPending}>
            {join.isPending ? "Subscribing…" : "Subscribe"}
          </Button>
        </div>
        <FieldError errors={[form.formState.errors.email]} />
      </Field>
    </form>
  )
}
