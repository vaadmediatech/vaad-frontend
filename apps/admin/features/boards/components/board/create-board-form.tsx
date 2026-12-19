"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "@vaad/auth/client"
import { useMultiStepForm } from "@vaad/hooks/use-multi-step-form"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { StepTransition } from "@vaad/ui/components/step-transition"
import { useRouter } from "next/navigation"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { MediaUploadFields } from "@/components/media-upload-fields"
import { adminRoutes } from "@/constants/navigation"
import { useCreateBoard } from "@/features/boards/hooks/mutations/use-create-board"
import { useBoardAssets } from "@/features/boards/hooks/queries/use-board-options"
import { useBoardDraft } from "@/features/boards/hooks/use-board-draft"
import {
  boardDetailsFields,
  createBoardSchema,
  type CreateBoardValues,
  emptyBoardValues,
  toCreateBoardPayload,
} from "@/features/boards/schemas/create-board"
import { locationSearchProvider } from "@/features/location/provider"
import { useFetchPartnerDetails } from "@/features/media-partners/hooks/queries/use-partner-details"
import { usePartnerOptions } from "@/features/media-partners/hooks/queries/use-partner-options"

import { BoardDetailsStep } from "./board-details-step"
import { BoardDraftAction } from "./board-draft-action"
import { BoardFormActions } from "./board-form-actions"
import { BoardFormLoading } from "./board-form-loading"

const steps = ["details", "media"] as const

export function CreateBoardForm() {
  const { data: session } = useSession()
  if (!session?.user.id) return <BoardFormLoading />
  return <BoardForm key={session.user.id} userId={session.user.id} />
}

function BoardForm({ userId }: { userId: string }) {
  const router = useRouter()
  const fetchPartnerDetails = useFetchPartnerDetails()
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
  const draft = useBoardDraft(userId, form)
  const assets = useBoardAssets()
  const partners = usePartnerOptions()
  const detailsUnavailable =
    step === "details" &&
    (assets.isPending ||
      partners.isPending ||
      assets.isError ||
      partners.isError)
  const mutation = useCreateBoard()
  const { trigger } = form
  const { ready } = draft

  useEffect(() => {
    if (!ready || step !== "media") return
    let active = true
    void trigger([...boardDetailsFields]).then((valid) => {
      if (active && !valid) void setStep("details", { history: "replace" })
    })
    return () => {
      active = false
    }
  }, [ready, step, trigger, setStep])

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
    if (step === "details") return goToMedia()
    if (mediaBlocked) return
    await form.handleSubmit(
      async (values) => {
        try {
          const partner = await fetchPartnerDetails(values.partnerId)
          if (!partner.partnerId) {
            form.setError("partnerId", {
              message:
                partner.status === "AWAITING_EMAIL_VERIFICATION"
                  ? "This partner has not verified their email yet. Select a verified partner."
                  : partner.verificationStatus === "NOT_SUBMITTED"
                    ? "This partner has not submitted verification yet. Select a verified partner."
                    : "This partner is not approved for board creation. Select another partner.",
            })
            goToDetails()
            return
          }
          await mutation.mutateAsync(
            toCreateBoardPayload({ ...values, partnerId: partner.partnerId })
          )
          draft.clear()
          router.replace(adminRoutes.boards)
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
      <DashboardPageHeader title="New board" backHref={adminRoutes.boards} />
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
                disabled={
                  !draft.ready ||
                  mutation.isPending ||
                  form.formState.isSubmitting
                }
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
                <StepTransition
                  step={navigation.currentStep}
                  direction={navigation.direction}
                >
                  {step === "details" ? (
                    <BoardDetailsStep
                      locationProvider={locationSearchProvider}
                    />
                  ) : (
                    <MediaUploadFields onBlockedChange={setMediaBlocked} />
                  )}
                </StepTransition>
                {!detailsUnavailable && (
                  <BoardFormActions
                    step={step}
                    pending={mutation.isPending || form.formState.isSubmitting}
                    mediaBlocked={mediaBlocked}
                    onBack={goToDetails}
                    onCancel={() => {
                      draft.save()
                      router.push(adminRoutes.boards)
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
