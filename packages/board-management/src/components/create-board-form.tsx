"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMultiStepForm } from "@vaad/hooks/use-multi-step-form"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { FieldError } from "@vaad/ui/components/field"
import type { Route } from "next"
import { useRouter } from "next/navigation"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import type { ReactNode } from "react"
import { useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { useBoardDraft } from "../hooks/use-board-draft"
import {
  boardDetailsFields,
  createBoardSchema,
  type CreateBoardValues,
  emptyBoardValues,
} from "../schemas/create-board"
import { BoardDraftAction } from "./board-draft-action"
import { BoardFormActions } from "./board-form-actions"
import { BoardFormLoading } from "./board-form-loading"
import { MediaUploadFields } from "./media-upload-fields"

const steps = ["details", "media"] as const

export type CreateBoardFormProps = {
  draftKey: string
  boardsHref: Route
  detailsUnavailable: boolean
  submissionBlocked?: boolean
  children: ReactNode
  onCreate: (values: CreateBoardValues) => Promise<void>
  resolvePartner?: (
    id: string
  ) => Promise<{ partnerId: string } | { error: string }>
}

export function CreateBoardForm({
  draftKey,
  boardsHref,
  detailsUnavailable: unavailable,
  submissionBlocked = false,
  children,
  onCreate,
  resolvePartner,
}: CreateBoardFormProps) {
  const router = useRouter()
  const [step, setStep] = useQueryState(
    "step",
    parseAsStringLiteral(steps)
      .withDefault("details")
      .withOptions({ history: "push" })
  )
  const [mediaBlocked, setMediaBlocked] = useState(false)
  const navigation = useMultiStepForm({
    steps,
    value: step,
    onChange: (next) => {
      void setStep(next)
    },
  })
  const form = useForm<CreateBoardValues>({
    resolver: zodResolver(createBoardSchema),
    defaultValues: emptyBoardValues(),
  })
  const draft = useBoardDraft(draftKey, form)
  const detailsUnavailable = step === "details" && unavailable
  const { trigger } = form
  const { ready } = draft

  useEffect(() => {
    if (!ready || step !== "media") return
    if (submissionBlocked) {
      void setStep("details", { history: "replace" })
      return
    }
    let active = true
    void trigger([...boardDetailsFields]).then((valid) => {
      if (active && !valid) void setStep("details", { history: "replace" })
    })
    return () => {
      active = false
    }
  }, [ready, step, trigger, setStep, submissionBlocked])

  async function goToMedia() {
    if (!(await form.trigger([...boardDetailsFields], { shouldFocus: true })))
      return
    draft.save()
    navigation.next()
  }

  function goToDetails() {
    draft.save()
    navigation.previous()
  }

  const submit = async () => {
    if (submissionBlocked || detailsUnavailable) return
    if (step === "details") return goToMedia()
    if (mediaBlocked) return
    await form.handleSubmit(
      async (values) => {
        try {
          const partner = resolvePartner
            ? await resolvePartner(values.partnerId)
            : { partnerId: values.partnerId }
          if ("error" in partner) {
            form.setError("partnerId", { message: partner.error })
            goToDetails()
            return
          }
          await onCreate({ ...values, partnerId: partner.partnerId })
          draft.clear()
          router.replace(boardsHref)
        } catch {
          // Keep the draft and form available after a failed request.
        }
      },
      (errors) => {
        if (boardDetailsFields.some((name) => name in errors)) goToDetails()
      }
    )()
  }

  return (
    <>
      <DashboardPageHeader title="New board" backHref={boardsHref} />
      <DashboardSection
        variant="outlined"
        className={step === "media" ? "mx-auto w-full max-w-xl" : undefined}
      >
        <DashboardSectionHeader
          title="Add new board"
          action={
            draft.ready && !detailsUnavailable ? (
              <BoardDraftAction
                hasDraft={draft.hasDraft}
                isSyncing={draft.isSyncing}
                disabled={!draft.ready || form.formState.isSubmitting}
                onClear={() => {
                  draft.discard()
                  setMediaBlocked(false)
                  if (step !== "details")
                    void setStep("details", { history: "replace" })
                }}
              />
            ) : null
          }
        />
        <DashboardSectionContent>
          {!draft.ready ? (
            <BoardFormLoading />
          ) : (
            <FormProvider {...form}>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  void submit()
                }}
                className="space-y-6"
              >
                {step === "details" ? (
                  children
                ) : (
                  <>
                    <MediaUploadFields onBlockedChange={setMediaBlocked} />
                    <FieldError errors={[form.formState.errors.photos]} />
                  </>
                )}
                {!detailsUnavailable && (
                  <BoardFormActions
                    submissionBlocked={submissionBlocked}
                    step={step}
                    pending={form.formState.isSubmitting}
                    mediaBlocked={mediaBlocked}
                    onBack={goToDetails}
                    onCancel={() => {
                      draft.save()
                      router.push(boardsHref)
                    }}
                  />
                )}
              </form>
            </FormProvider>
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
