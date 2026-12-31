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
import type { ReactNode } from "react"
import { useState } from "react"
import { FormProvider, useForm } from "react-hook-form"

import {
  boardDetailsFields,
  createBoardSchema,
  type CreateBoardValues,
} from "../schemas/create-board"
import type { BoardEditPayload } from "../schemas/edit-board"
import {
  boardAssetEditSchema,
  boardEditValues,
  boardInformationChanges,
} from "../schemas/edit-board"
import type { Board } from "../types"
import { MediaUploadFields } from "./media-upload-fields"

export type BoardEditDialogProps = {
  board: Board
  open: boolean
  onOpenChange: (open: boolean) => void
  description?: string
  children: ReactNode
  onSave: (changes: BoardEditPayload) => Promise<unknown>
  resolvePartner?: (id: string) => Promise<string | undefined>
}
export function BoardEditDialog({
  open,
  onOpenChange,
  ...props
}: BoardEditDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <BoardEditForm
          key={props.board._id}
          {...props}
          onClose={() => onOpenChange(false)}
        />
      )}
    </Dialog>
  )
}
function BoardEditForm({
  board,
  onClose,
  description,
  children,
  onSave,
  resolvePartner,
}: Omit<BoardEditDialogProps, "open" | "onOpenChange"> & {
  onClose: () => void
}) {
  const [baseline] = useState(() => boardEditValues(board))
  const form = useForm<CreateBoardValues>({
    resolver: zodResolver(createBoardSchema),
    defaultValues: baseline,
  })
  const [tab, setTab] = useState<"information" | "assets">("information")
  const [mediaBlocked, setMediaBlocked] = useState(false)
  const [saving, setSaving] = useState(false)

  const { dirtyFields, errors } = form.formState
  const informationChanged = boardDetailsFields.some(
    (field) => !!dirtyFields[field]
  )
  const assetsChanged = !!dirtyFields.photos || !!dirtyFields.description
  const hasChanges = informationChanged || assetsChanged

  async function save() {
    if (saving || mediaBlocked || !hasChanges) return
    setSaving(true)
    try {
      if (
        informationChanged &&
        !(await form.trigger([...boardDetailsFields], { shouldFocus: true }))
      ) {
        setTab("information")
        return
      }
      const values = form.getValues()
      const changes: BoardEditPayload = informationChanged
        ? boardInformationChanges(values, baseline)
        : {}
      if (assetsChanged) {
        const result = boardAssetEditSchema.safeParse(values)
        if (!result.success) {
          setTab("assets")
          for (const issue of result.error.issues) {
            const field = issue.path[0]
            if (field === "photos" || field === "description")
              form.setError(field, { message: issue.message })
          }
          return
        }
        if (dirtyFields.photos) changes.photos = result.data.photos
        if (dirtyFields.description)
          changes.description = result.data.description ?? ""
      }
      if (changes.partnerId && resolvePartner) {
        const partner = await resolvePartner(changes.partnerId)
        if (!partner) {
          setTab("information")
          form.setError("partnerId", {
            message: "Select an approved media partner.",
          })
          return
        }
        changes.partnerId = partner
      }
      if (Object.keys(changes).length) {
        await onSave(changes)
        onClose()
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
        <DialogDescription className={description ? undefined : "sr-only"}>
          {description ?? "Update board information or assets."}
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
                {children}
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
              disabled={!hasChanges || mediaBlocked}
            >
              Save changes
            </LoadingButton>
          </div>
        </form>
      </FormProvider>
    </DialogContent>
  )
}
