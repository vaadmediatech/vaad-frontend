"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { UploadFile } from "@vaad/hooks/use-multiple-file-upload"
import { useMultipleFileUpload } from "@vaad/hooks/use-multiple-file-upload"
import { Button } from "@vaad/ui/components/button"
import {
  type DateRange,
  DateRangePicker,
} from "@vaad/ui/components/date-range-picker"
import { FieldError } from "@vaad/ui/components/field"
import {
  FormField,
  SelectField,
  TextField,
} from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { MultiFileUpload } from "@vaad/ui/components/multi-file-upload"
import { toast } from "@vaad/ui/components/notify"
import { StartDatePicker } from "@vaad/ui/components/start-date-picker"
import { type ReactNode, useCallback, useEffect, useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import {
  arconAdvertisingMedia,
  arconApplicantTypes,
  arconRenewalOptions,
} from "../constants/arcon-vetting"
import { useSubmitArconVetting } from "../hooks/mutations/use-submit-arcon-vetting"
import {
  type ArconVettingFormValues,
  arconVettingSchema,
  type ArconVettingSubmission,
  emptyArconVettingForm,
} from "../schemas/arcon-vetting"

const applicantOptions = arconApplicantTypes.map((value) => ({
  label: value,
  value,
}))
const advertisingOptions = arconAdvertisingMedia.map((value) => ({
  label: value,
  value,
}))
const renewalOptions = arconRenewalOptions.map((value) => ({
  label: value,
  value,
}))

export function ArconVettingForm() {
  const form = useForm<ArconVettingFormValues>({
    resolver: zodResolver(arconVettingSchema),
    defaultValues: emptyArconVettingForm,
  })
  const durationEnd = useWatch({
    control: form.control,
    name: "campaignDurationEndDate",
  })
  const submit = useSubmitArconVetting()
  const [authorizationFiles, setAuthorizationFiles] = useState<UploadFile[]>([])
  const [artworkFiles, setArtworkFiles] = useState<UploadFile[]>([])
  const [documentErrors, setDocumentErrors] = useState<{
    authorization?: string
    artwork?: string
  }>({})
  const [resetKey, setResetKey] = useState(0)

  const handleAuthorizationFilesChange = useCallback((files: UploadFile[]) => {
    setAuthorizationFiles(files)
    if (files.some((file) => file.status === "complete" && file.url))
      setDocumentErrors((current) => ({ ...current, authorization: undefined }))
  }, [])
  const handleArtworkFilesChange = useCallback((files: UploadFile[]) => {
    setArtworkFiles(files)
    if (files.some((file) => file.status === "complete" && file.url))
      setDocumentErrors((current) => ({ ...current, artwork: undefined }))
  }, [])

  function handleValidSubmit(values: ArconVettingFormValues) {
    const errors = {
      authorization: !authorizationFiles.some(
        (file) => file.status === "complete" && file.url
      )
        ? "Upload the advertiser's authorization letter."
        : undefined,
      artwork: !artworkFiles.some(
        (file) => file.status === "complete" && file.url
      )
        ? "Upload the advertising artwork or creative material."
        : undefined,
    }
    setDocumentErrors(errors)
    if (errors.authorization || errors.artwork) {
      toast.warning("Upload both required documents to continue.")
      return
    }
    const authorizationLetterUrl = authorizationFiles.find(
      (file) => file.status === "complete" && file.url
    )?.url
    const creativeMaterialUrl = artworkFiles.find(
      (file) => file.status === "complete" && file.url
    )?.url
    if (!authorizationLetterUrl || !creativeMaterialUrl) return

    submit.mutate(
      {
        ...values,
        authorizationLetterUrl,
        creativeMaterialUrl,
      } satisfies ArconVettingSubmission,
      { onSuccess: resetForm }
    )
  }

  function resetForm() {
    form.reset(emptyArconVettingForm)
    setAuthorizationFiles([])
    setArtworkFiles([])
    setDocumentErrors({})
    setResetKey((key) => key + 1)
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(handleValidSubmit)}
      className="rounded-3xl border border-border/70 bg-surface-600/10 p-3 sm:p-5 md:p-8"
    >
      <header className="mb-6 border-b border-border pb-5">
        <h2 className="text-xl font-semibold">Request ARCON Vetting</h2>
        <div aria-hidden="true" className="mt-3 h-0.5 w-8 bg-primary" />
        <p className="mt-2 text-sm text-muted-foreground">
          Submit your advertisement for ARCON vetting. Provide the required
          details and documents to get started with the review process.
        </p>
      </header>

      <div className="bg-white p-2 md:p-5">
        <div className="grid gap-x-6 gap-y-3 sm:gap-y-5 md:grid-cols-2">
          <TextField
            label="Company or business name"
            placeholder="Company or business name"
            error={form.formState.errors.companyBusinessName?.message}
            {...form.register("companyBusinessName")}
          />
          <TextField
            label="Company Address"
            placeholder="Company address"
            error={form.formState.errors.companyAddress?.message}
            {...form.register("companyAddress")}
          />
          <Controller
            name="applicantType"
            control={form.control}
            render={({ field }) => (
              <SelectField
                label="Applicant Type"
                value={field.value}
                options={applicantOptions}
                onChange={field.onChange}
                error={form.formState.errors.applicantType?.message}
              />
            )}
          />
          <TextField
            label="Brand or product name"
            placeholder="Brand or product name"
            error={form.formState.errors.brandProductName?.message}
            {...form.register("brandProductName")}
          />
          <TextField
            label="Campaign Title"
            placeholder="Campaign title"
            error={form.formState.errors.campaignTitle?.message}
            {...form.register("campaignTitle")}
          />
          <Controller
            name="proposedCampaignStartDate"
            control={form.control}
            render={({ field }) => (
              <FormField
                label="Proposed campaign start date"
                error={form.formState.errors.proposedCampaignStartDate?.message}
              >
                {(id) => (
                  <StartDatePicker
                    id={id}
                    value={dateFromIso(field.value)}
                    onChange={(date) => field.onChange(toIsoDate(date))}
                    placeholder="Proposed campaign start date"
                    invalid={!!form.formState.errors.proposedCampaignStartDate}
                  />
                )}
              </FormField>
            )}
          />
          <Controller
            name="advertisingMedium"
            control={form.control}
            render={({ field }) => (
              <SelectField
                label="Advertising medium"
                value={field.value}
                options={advertisingOptions}
                onChange={field.onChange}
                error={form.formState.errors.advertisingMedium?.message}
              />
            )}
          />
          <Controller
            name="arconRenewal"
            control={form.control}
            render={({ field }) => (
              <SelectField
                label="ARCON Renewal"
                value={field.value}
                options={renewalOptions}
                onChange={field.onChange}
                error={form.formState.errors.arconRenewal?.message}
              />
            )}
          />
          <div className="md:col-span-2">
            <Controller
              name="campaignDurationStartDate"
              control={form.control}
              render={({ field }) => (
                <FormField
                  label="Campaign Duration"
                  error={
                    form.formState.errors.campaignDurationStartDate?.message ??
                    form.formState.errors.campaignDurationEndDate?.message
                  }
                >
                  {(id) => (
                    <DateRangePicker
                      id={id}
                      value={{
                        from: dateFromIso(field.value),
                        to: dateFromIso(durationEnd),
                      }}
                      onValueChange={(range: DateRange | undefined) => {
                        field.onChange(range?.from ? toIsoDate(range.from) : "")
                        form.setValue(
                          "campaignDurationEndDate",
                          range?.to ? toIsoDate(range.to) : "",
                          { shouldDirty: true, shouldValidate: true }
                        )
                      }}
                      placeholder="Select campaign duration"
                    />
                  )}
                </FormField>
              )}
            />
          </div>
        </div>

        <FormSection title="Contact Details">
          <TextField
            label="Name"
            placeholder="Name"
            autoComplete="name"
            error={form.formState.errors.contactName?.message}
            {...form.register("contactName")}
          />
          <TextField
            label="Company"
            placeholder="Company"
            autoComplete="organization"
            error={form.formState.errors.contactCompany?.message}
            {...form.register("contactCompany")}
          />
          <TextField
            label="Phone/WhatsApp"
            placeholder="Phone/WhatsApp"
            type="tel"
            autoComplete="tel"
            error={form.formState.errors.phoneNumber?.message}
            {...form.register("phoneNumber")}
          />
          <TextField
            label="Email Address"
            placeholder="Email address"
            type="email"
            autoComplete="email"
            error={form.formState.errors.email?.message}
            {...form.register("email")}
          />
        </FormSection>

        <FormSection title="Document Upload">
          <LocalDocumentUpload
            key={`authorization-${resetKey}`}
            label="Upload Advertiser's authorization letter"
            files={authorizationFiles}
            error={documentErrors.authorization}
            onFilesChange={handleAuthorizationFilesChange}
          />
          <LocalDocumentUpload
            key={`artwork-${resetKey}`}
            label="Upload Advertising artwork or creative material"
            files={artworkFiles}
            error={documentErrors.artwork}
            onFilesChange={handleArtworkFilesChange}
          />
        </FormSection>

        <div className="mt-7 flex justify-end gap-3 pt-1 sm:pt-5">
          <Button type="button" variant="outline" onClick={resetForm}>
            Cancel
          </Button>
          <LoadingButton type="submit" pending={submit.isPending}>
            Submit
          </LoadingButton>
        </div>
      </div>
    </form>
  )
}

function FormSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-7 border-t border-border pt-6">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-4 grid gap-x-6 gap-y-3 sm:gap-y-5 md:grid-cols-2">
        {children}
      </div>
    </section>
  )
}

function LocalDocumentUpload({
  label,
  files,
  error,
  onFilesChange,
}: {
  label: string
  files: UploadFile[]
  error?: string
  onFilesChange: (files: UploadFile[]) => void
}) {
  const upload = useMultipleFileUpload()

  useEffect(() => {
    onFilesChange(upload.files)
  }, [upload.files, onFilesChange])

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      <MultiFileUpload
        files={files}
        completedFileLabel="Selected"
        onFilesAdded={(incoming) => upload.addFiles(incoming.slice(0, 1))}
        onRetry={upload.retry}
        onCancel={upload.cancel}
        onRemove={upload.remove}
        options={{
          accept: {
            "application/pdf": [".pdf"],
            "image/jpeg": [".jpg", ".jpeg"],
            "image/png": [".png"],
          },
          maxSize: 5 * 1024 * 1024,
          maxFiles: 1,
        }}
        uploadDescription="PDF, JPG or PNG up to 5MB"
      />
      {error && <FieldError>{error}</FieldError>}
    </div>
  )
}

function dateFromIso(value: string) {
  if (!value) return undefined
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return undefined
  return new Date(year, month - 1, day)
}

function toIsoDate(value: Date) {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, "0")
  const day = String(value.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}
