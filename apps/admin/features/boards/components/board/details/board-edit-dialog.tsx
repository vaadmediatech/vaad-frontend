"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FieldError } from "@vaad/ui/components/field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { ScrollIndicator } from "@vaad/ui/components/scroll-indicator"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@vaad/ui/components/tabs"
import { useState } from "react"
import { FormProvider, useForm, useWatch } from "react-hook-form"

import { MediaUploadFields } from "@/components/media-upload-fields"
import { useEditBoard } from "@/features/boards/hooks/mutations/use-edit-board"
import {
  createBoardSchema,
  type CreateBoardValues,
} from "@/features/boards/schemas/create-board"
import {
  boardAssetEditSchema,
  boardEditValues,
  boardInformationChanges,
  boardInformationEditFields,
} from "@/features/boards/schemas/edit-board"
import type { Board } from "@/features/boards/types"
import { locationSearchProvider } from "@/features/location/provider"
import { useFetchPartnerDetails } from "@/features/media-partners/hooks/queries/use-partner-details"

import { BoardDetailsStep } from "../board-details-step"

export function BoardEditDialog({
  board,
  open,
  onOpenChange,
}: {
  board: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <BoardEditForm
          key={board._id}
          board={board}
          onClose={() => onOpenChange(false)}
        />
      )}
    </Dialog>
  )
}

function BoardEditForm({
  board,
  onClose,
}: {
  board: Board
  onClose: () => void
}) {
  const [baseline] = useState(() => boardEditValues(board))
  const form = useForm<CreateBoardValues>({
    resolver: zodResolver(createBoardSchema),
    defaultValues: boardEditValues(board),
  })
  const [tab, setTab] = useState<"information" | "assets">("information")
  const [mediaBlocked, setMediaBlocked] = useState(false)
  const [saving, setSaving] = useState(false)
  const mutation = useEditBoard(board._id)
  const fetchPartner = useFetchPartnerDetails()
  const { dirtyFields, errors } = form.formState
  const [photos, description] = useWatch({
    control: form.control,
    name: ["photos", "description"],
  })
  const hasChanges =
    tab === "information"
      ? boardInformationEditFields.some((field) => !!dirtyFields[field])
      : JSON.stringify(photos) !== JSON.stringify(baseline.photos) ||
        (description ?? "") !== (baseline.description ?? "")

  async function save() {
    if (saving || mutation.isPending) return
    if (
      tab === "information" &&
      !(await form.trigger([...boardInformationEditFields], {
        shouldFocus: true,
      }))
    )
      return
    const values = form.getValues()
    if (tab === "assets") {
      if (mediaBlocked) return
      const result = boardAssetEditSchema.safeParse(values)
      if (!result.success) {
        for (const issue of result.error.issues) {
          const field = issue.path[0]
          if (field === "photos" || field === "description")
            form.setError(field, { message: issue.message })
        }
        return
      }
    }
    setSaving(true)
    try {
      if (tab === "information") {
        const changes = boardInformationChanges(values, baseline)
        if (changes.partnerId) {
          const partner = await fetchPartner(changes.partnerId)
          if (!partner.partnerId) {
            form.setError("partnerId", {
              message: "Select an approved media partner.",
            })
            return
          }
          changes.partnerId = partner.partnerId
        }
        if (Object.keys(changes).length) {
          await mutation.mutateAsync(changes)
          onClose()
        }
      } else {
        const changes: { photos?: string[]; description?: string } = {}
        if (JSON.stringify(values.photos) !== JSON.stringify(baseline.photos))
          changes.photos = values.photos
        if ((values.description ?? "") !== (baseline.description ?? ""))
          changes.description = values.description ?? ""
        if (Object.keys(changes).length) {
          await mutation.mutateAsync(changes)
          onClose()
        }
      }
    } catch {
      // The API client reports request errors. Keep the form open for retry.
    } finally {
      setSaving(false)
    }
  }

  return (
    <DialogContent variant="form" size="large" className="grid-rows-[auto_1fr]">
      <DialogHeader>
        <DialogTitle>Edit Details</DialogTitle>
        <DialogDescription className="sr-only">
          Update board information or assets.
        </DialogDescription>
      </DialogHeader>
      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void save()
          }}
          className="flex min-w-0 flex-col gap-4"
        >
          <Tabs
            className="flex-1"
            value={tab}
            onValueChange={(value) => {
              if (value === "information" || value === "assets") setTab(value)
            }}
          >
            <TabsList>
              <TabsTrigger value="information" disabled={saving}>
                Information
              </TabsTrigger>
              <TabsTrigger value="assets" disabled={saving}>
                Assets
              </TabsTrigger>
            </TabsList>
            <TabsContent value="information" keepMounted>
              <ScrollIndicator
                label="Board information"
                className="max-h-[70dvh]"
              >
                <BoardDetailsStep
                  locationProvider={locationSearchProvider}
                  currentPartnerId={board.partnerId}
                  currentAddress={board.locationAddress}
                />
              </ScrollIndicator>
            </TabsContent>
            <TabsContent value="assets" keepMounted>
              <ScrollIndicator label="Board assets" className="max-h-[70dvh]">
                <MediaUploadFields
                  onBlockedChange={setMediaBlocked}
                  preserveAssetsOnSwitch
                />
                <FieldError errors={[errors.photos, errors.description]} />
              </ScrollIndicator>
            </TabsContent>
          </Tabs>
          <div className="mt-auto flex justify-end gap-2 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={onClose}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={saving}
              loadingText="Saving…"
              disabled={!hasChanges || (tab === "assets" && mediaBlocked)}
            >
              Save changes
            </LoadingButton>
          </div>
        </form>
      </FormProvider>
    </DialogContent>
  )
}
