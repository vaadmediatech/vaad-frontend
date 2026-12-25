"use client"

import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Trash2Icon } from "lucide-react"
import { useState } from "react"

import { useDeleteSubscriber } from "../hooks/mutations/use-delete-subscriber"
import type { Subscriber } from "../types"

export function DeleteSubscriberAction({
  subscriber,
}: {
  subscriber: Subscriber
}) {
  const [open, setOpen] = useState(false)
  const mutation = useDeleteSubscriber(subscriber.subscriberId)

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Delete subscriber ${subscriber.email}`}
        onClick={() => setOpen(true)}
      >
        <Trash2Icon aria-hidden="true" />
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete subscriber?"
        icon={<Trash2Icon />}
        description={
          <>
            Permanently delete <strong>{subscriber.email}</strong> from the
            subscriber list? This cannot be undone.
          </>
        }
        confirmLabel="Delete subscriber"
        onConfirm={async () => {
          await mutation.mutateAsync()
        }}
      />
    </>
  )
}
