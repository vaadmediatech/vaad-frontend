"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Progress } from "@vaad/ui/components/progress"
import { StepTransition } from "@vaad/ui/components/step-transition"
import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { FormProvider, useForm, useWatch } from "react-hook-form"

import { stepFields, steps } from "../constants/steps"
import { useRegistrationDraft } from "../hooks/use-registration-draft"
import { useRegistrationNavigation } from "../hooks/use-registration-navigation"
import { useRegistrationSave } from "../hooks/use-registration-save"
import {
  missingRegistrationItems,
  registrationFormSchema,
  type RegistrationFormValues,
  registrationSubmitSchema,
  registrationValuesFromResponse,
} from "../schemas/registration"
import type { PartnerRegistrationResponse } from "../types"
import { BusinessFields } from "./business-fields"
import { ContactFields } from "./contact-fields"
import { LocationFields } from "./location-fields"
import type { RegistrationProps } from "./registration"
import { RegistrationSteps } from "./registration-steps"
const headings = {
  "business-information": [
    "Tell us about your business",
    "Provide your media agency's details to get started as a VAAD media partner.",
  ],
  "contact-information": [
    "Contact Persons",
    "Primary and secondary contact details",
  ],
  "business-location": [
    "Where are your billboards located?",
    "Select every city where your agency has billboard inventory",
  ],
} as const

export type RegistrationWizardProps = RegistrationProps & {
  registration: PartnerRegistrationResponse
}

export function RegistrationWizard({
  registration,
  variant,
  preview,
}: RegistrationWizardProps) {
  const dashboard = variant === "dashboard"
  const router = useRouter()
  const home = preview ? "/?preview=dashboard" : "/"
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [hasPendingUpload, setHasPendingUpload] = useState(false)
  const [showMissing, setShowMissing] = useState(false)
  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationFormSchema),
    defaultValues: registrationValuesFromResponse(registration),
  })
  const draft = useRegistrationDraft(form, registration, preview)
  const navigation = useRegistrationNavigation(draft.resume)
  const [previousStep, setPreviousStep] = useState(navigation.currentStep)
  if (previousStep !== navigation.currentStep) {
    setPreviousStep(navigation.currentStep)
    setMessage(null)
    setShowMissing(false)
    setHasPendingUpload(false)
    setConfirming(false)
  }
  const currentValues = useWatch({ control: form.control })
  const canSubmitCurrentValues =
    registrationSubmitSchema.safeParse(currentValues).success
  const { saveCurrentStep, isPending, submitRegistration } =
    useRegistrationSave(form, registration, navigation.currentStep, preview)
  async function continueStep() {
    setMessage(null)
    if (hasPendingUpload) {
      setMessage("Wait for your uploads to finish before continuing.")
      return
    }
    if (!dashboard && navigation.isLastStep && incomplete) {
      setShowMissing(true)
      return
    }
    if (!(await form.trigger([...stepFields[navigation.currentStep]]))) return
    try {
      const saved = await saveCurrentStep()
      const remaining = draft.saved(navigation.currentStep, saved)
      if (navigation.isLastStep) {
        if (remaining) {
          navigation.goToStep(remaining)
          return
        }
        if (dashboard && !preview) {
          if (!saved.canSubmit) {
            setMessage(
              saved.missing.length
                ? "Locations saved. Complete " +
                    saved.missing.join(", ") +
                    " before submitting."
                : "Complete the required registration information before submitting."
            )
            return
          }
          setConfirming(true)
          return
        }
        if (preview) {
          router.push("/onboarding?preview=submitted")
          return
        }
        const localValidation = registrationSubmitSchema.safeParse(
          form.getValues()
        )
        if (!localValidation.success) {
          setMessage(
            localValidation.error.issues[0]?.message ??
              "Complete the required registration information."
          )
          return
        }
        if (!saved.canSubmit) {
          setMessage(
            saved.missing.length
              ? `Complete the remaining items: ${saved.missing.join(", ")}.`
              : "Complete the required registration information before submitting."
          )
          return
        }
        await submitRegistration.mutateAsync()
        draft.clear()
        return
      }
      navigation.next()
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Your registration could not be saved."
      setMessage(errorMessage)
    }
  }

  if (!draft.resume) return <Loading label="Restoring registration…" />
  if (draft.conflicts.length)
    return (
      <section className="mx-auto max-w-xl space-y-4 p-6">
        <h2 className="text-lg font-semibold">
          Your registration changed elsewhere
        </h2>
        <p>
          Choose which version to use for the changed fields. Your other edits
          will be preserved.
        </p>
        <ul>
          {draft.conflicts.map((field) => (
            <li key={field}>
              {field.replaceAll(".", " ").replace(/([A-Z])/g, " $1")}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => draft.resolve(true)}>
            Use saved details
          </Button>
          <Button onClick={() => draft.resolve(false)}>Keep my edits</Button>
        </div>
      </section>
    )
  const { currentStep, currentStepIndex, isLastStep } = navigation
  const [title, description] = headings[currentStep]
  const busy = isPending || hasPendingUpload
  const dirty = stepFields[currentStep].some(
    (field) => form.getFieldState(field, form.formState).isDirty
  )
  const incomplete = !preview && !canSubmitCurrentValues
  const card = (
    <section className="rounded-2xl border border-muted bg-card px-5 py-6 sm:px-8 sm:py-10 lg:px-12">
      <header className="mb-8 flex items-start justify-between gap-4 sm:mb-10">
        <div>
          <h1 className="text-xl font-semibold sm:text-2xl sm:leading-9">
            {title}
          </h1>
          <p className="mt-2 text-sm text-grey-400">{description}</p>
        </div>
        {!dashboard && (
          <Button
            type="button"
            variant="link"
            size="inline"
            disabled={busy}
            onClick={() => router.replace(home)}
          >
            <span className="text-base font-normal">Skip</span>
          </Button>
        )}
      </header>
      {registration.verificationStatus === "REJECTED" &&
        registration.verificationNote && (
          <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm">
            {registration.verificationNote}
          </div>
        )}

      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void continueStep()
          }}
        >
          <StepTransition
            step={navigation.currentStep}
            direction={navigation.direction}
          >
            {navigation.currentStep === "business-information" ? (
              <BusinessFields
                registration={registration}
                onUploadingChange={setHasPendingUpload}
                disabled={!registration.canEdit || isPending}
                preview={preview}
                variant={variant}
              />
            ) : navigation.currentStep === "contact-information" ? (
              <ContactFields
                variant={variant}
                disabled={!registration.canEdit || isPending}
              />
            ) : (
              <LocationFields
                variant={variant}
                disabled={!registration.canEdit || isPending}
              />
            )}
          </StepTransition>

          {message && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {message}
            </p>
          )}
          {showMissing && incomplete && isLastStep && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              Complete {missingRegistrationItems(form.getValues()).join(", ")}{" "}
              before submitting.
            </p>
          )}
          <footer className="mt-10 flex justify-end gap-4 sm:mt-18">
            {(dashboard || !navigation.isFirstStep) && (
              <Button
                type="button"
                variant="outline"
                size="spacious"
                className={
                  dashboard ? undefined : "min-w-0 flex-1 sm:w-46 sm:flex-none"
                }
                disabled={busy}
                onClick={() =>
                  navigation.isFirstStep
                    ? router.replace(home)
                    : navigation.previous()
                }
              >
                {navigation.isFirstStep ? "Cancel" : "Previous"}
              </Button>
            )}
            <LoadingButton
              size="spacious"
              className={
                dashboard ? undefined : "min-w-0 flex-1 sm:w-46 sm:flex-none"
              }
              type="submit"
              pending={busy}
              disabled={
                (isLastStep && !currentValues.locations?.length) ||
                (dashboard &&
                  !preview &&
                  !isLastStep &&
                  !dirty &&
                  (currentStep === "business-information"
                    ? !registration.business.complete
                    : !registration.contacts.complete))
              }
            >
              {dashboard ? "Save changes" : isLastStep ? "Submit" : "Continue"}
            </LoadingButton>
          </footer>
        </form>
      </FormProvider>
    </section>
  )
  if (dashboard)
    return (
      <>
        <div className="flex items-center gap-3">
          <Button
            nativeButton={false}
            render={<Link href={home} />}
            variant="ghost"
            size="icon"
            aria-label="Back to dashboard"
          >
            <ArrowLeftIcon />
          </Button>
          <h1 className="text-2xl font-medium">Business Verification</h1>
        </div>
        <div className="mx-auto w-full max-w-208">
          <RegistrationSteps
            index={currentStepIndex}
            onSelect={navigation.goToStep}
            disabled={busy}
          />
          {card}
          <ConfirmDialog
            open={confirming}
            onOpenChange={setConfirming}
            destructive={false}
            title="Submit registration for review?"
            description="Your changes have been saved. By submitting, you agree to VAAD Media’s Terms and Conditions and Media Partner Policy."
            confirmLabel="Agree and submit"
            cancelLabel="Later"
            onConfirm={async () => {
              await submitRegistration.mutateAsync()
              draft.clear()
            }}
          />
        </div>
      </>
    )
  return (
    <main className="min-h-screen bg-surface-100 px-4 py-8 sm:px-8 lg:py-18">
      <div className="mx-auto max-w-289">
        <Progress
          aria-label="Registration progress"
          value={((currentStepIndex + 1) / steps.length) * 100}
          className="[&_[data-slot=progress-track]]:h-1.5"
        />
        <p className="mt-4 mb-8 text-right text-base text-grey-400">
          Step {currentStepIndex + 1}/{steps.length}
        </p>
        {card}
      </div>
    </main>
  )
}
