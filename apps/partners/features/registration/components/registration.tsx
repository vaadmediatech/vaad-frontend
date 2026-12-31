"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMultiStepForm } from "@vaad/hooks/use-multi-step-form"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Progress } from "@vaad/ui/components/progress"
import { SectionError } from "@vaad/ui/components/section-error"
import { StepTransition } from "@vaad/ui/components/step-transition"
import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { FormProvider, useForm, useWatch } from "react-hook-form"

import { steps } from "../constants/steps"
import { useRegistration } from "../hooks/queries/use-registration"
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
import { previewRegistration } from "./registration-preview"
import { RegistrationSteps } from "./registration-steps"
import { RegistrationSubmitted } from "./registration-submitted"
const headings = {
  business: [
    "Tell us about your business",
    "Provide your media agency's details to get started as a VAAD media partner.",
  ],
  contacts: ["Contact Persons", "Primary and secondary contact details"],
  locations: [
    "Where are your billboards located?",
    "Select every city where your agency has billboard inventory",
  ],
} as const

export type RegistrationProps = {
  variant: "onboarding" | "dashboard"
  preview: boolean
}

export function Registration({ variant, preview }: RegistrationProps) {
  if (preview)
    return (
      <RegistrationWizard
        registration={previewRegistration}
        variant={variant}
        preview
      />
    )
  return <LiveRegistration variant={variant} />
}

function LiveRegistration({ variant }: Pick<RegistrationProps, "variant">) {
  const registration = useRegistration()

  if (registration.isPending && !registration.data)
    return (
      <Loading
        variant="shimmer"
        label="Loading registration…"
        className="min-h-screen"
      />
    )
  if (!registration.data && registration.isError)
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <SectionError onRetry={() => void registration.refetch()} />
      </div>
    )
  if (!registration.data)
    return <Loading label="Loading registration…" className="min-h-screen" />
  if (
    !registration.data.canEdit ||
    registration.data.verificationStatus === "PENDING" ||
    registration.data.verificationStatus === "APPROVED"
  )
    return <RegistrationSubmitted registration={registration.data} />

  return (
    <RegistrationWizard
      registration={registration.data}
      variant={variant}
      preview={false}
    />
  )
}

function RegistrationWizard({
  registration,
  variant,
  preview,
}: RegistrationProps & { registration: PartnerRegistrationResponse }) {
  const dashboard = variant === "dashboard"
  const router = useRouter()
  const home = preview ? "/?preview=dashboard" : "/"
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [hasPendingUpload, setHasPendingUpload] = useState(false)
  const [showMissing, setShowMissing] = useState(false)
  const navigation = useMultiStepForm({ steps })
  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationFormSchema),
    defaultValues: registrationValuesFromResponse(registration),
  })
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
    const stepFields =
      navigation.currentStep === "business"
        ? ([
            "businessName",
            "address",
            "logo",
            "cacCertificate",
            "vatCertificate",
            "ssaaLicense",
          ] as const)
        : navigation.currentStep === "contacts"
          ? ([
              "primaryContact.fullName",
              "primaryContact.designation",
              "primaryContact.phoneNumber",
              "primaryContact.email",
              "secondaryContact.fullName",
              "secondaryContact.designation",
              "secondaryContact.phoneNumber",
              "secondaryContact.email",
            ] as const)
          : (["locations", "otherLocation"] as const)
    if (!(await form.trigger([...stepFields]))) return
    try {
      const saved = await saveCurrentStep()
      if (navigation.isLastStep) {
        if (dashboard && !preview) {
          form.reset(registrationValuesFromResponse(saved))
          if (!saved.canSubmit) {
            setMessage(
              "Locations saved. Complete " +
                missingRegistrationItems(
                  registrationValuesFromResponse(saved)
                ).join(", ") +
                " before submitting."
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
        return
      }
      if (dashboard && !preview)
        form.reset(registrationValuesFromResponse(saved))
      navigation.next()
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Your registration could not be saved."
      setMessage(errorMessage)
    }
  }

  async function leave(action: "previous" | "skip") {
    setMessage(null)
    if (isPending || hasPendingUpload) return
    try {
      await saveCurrentStep()
      if (action === "previous") navigation.previous()
      else router.replace(home)
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Your registration could not be saved."
      )
    }
  }
  const { currentStep, currentStepIndex, isLastStep } = navigation
  const [title, description] = headings[currentStep]
  const busy = isPending || hasPendingUpload
  const dirty = form.formState.isDirty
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
            onClick={() => void leave("skip")}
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
            {navigation.currentStep === "business" ? (
              <BusinessFields
                registration={registration}
                onUploadingChange={setHasPendingUpload}
                disabled={!registration.canEdit || isPending}
                preview={preview}
                variant={variant}
              />
            ) : navigation.currentStep === "contacts" ? (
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
            {dashboard ? (
              <Button
                type="button"
                variant="outline"
                size="spacious"
                disabled={busy}
                onClick={() => router.replace(home)}
              >
                Cancel
              </Button>
            ) : (
              (currentStep === "contacts" || (isLastStep && incomplete)) && (
                <Button
                  type="button"
                  size="spacious"
                  className="min-w-0 flex-1 sm:w-46 sm:flex-none"
                  variant="outline"
                  disabled={busy}
                  onClick={() => void leave("previous")}
                >
                  Previous
                </Button>
              )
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
                  (currentStep === "business"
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
            onSelect={(step) => {
              if (preview || !dirty) {
                setMessage(null)
                navigation.goToStep(step)
              } else setMessage("Save your changes before switching steps.")
            }}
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
