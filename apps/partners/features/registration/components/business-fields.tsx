"use client"

import { TextField } from "@vaad/ui/components/form-field"
import { useEffect, useState } from "react"
import { Controller, useFormContext } from "react-hook-form"

import type { RegistrationFormValues } from "../schemas/registration"
import type {
  PartnerRegistrationFile,
  PartnerRegistrationResponse,
} from "../types"
import { RegistrationFileUpload } from "./registration-file-upload"

const logoAccept = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
}

const documentAccept = {
  "application/pdf": [".pdf"],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
}

export type BusinessFieldsProps = {
  registration?: PartnerRegistrationResponse
  disabled?: boolean
  variant: "dashboard" | "onboarding"
  preview?: boolean
  onUploadingChange?: (pending: boolean) => void
}

export function BusinessFields({
  registration,
  disabled = false,
  variant,
  preview = false,
  onUploadingChange,
}: BusinessFieldsProps) {
  const dashboard = variant === "dashboard"
  const { control } = useFormContext<RegistrationFormValues>()
  const [pendingUploads, setPendingUploads] = useState(new Set<string>())

  function updatePending(kind: string, pending: boolean) {
    setPendingUploads((current) => {
      const next = new Set(current)
      if (pending) next.add(kind)
      else next.delete(kind)
      return next
    })
  }

  useEffect(() => {
    onUploadingChange?.(pendingUploads.size > 0)
  }, [onUploadingChange, pendingUploads.size])

  return (
    <div className={dashboard ? "grid gap-10" : "grid gap-y-8 lg:grid-cols-2"}>
      <div
        className={
          dashboard
            ? "grid gap-x-3 gap-y-6 sm:grid-cols-2"
            : "space-y-6 lg:self-center lg:pr-12"
        }
      >
        <Controller
          control={control}
          name="businessName"
          render={({ field, fieldState }) => (
            <TextField
              controlSize="lg"
              {...field}
              value={field.value}
              label="OOH Media Agency Name"
              placeholder="Enter your registered business name"
              error={fieldState.error?.message}
              disabled={disabled}
            />
          )}
        />
        <Controller
          control={control}
          name="address"
          render={({ field, fieldState }) => (
            <TextField
              controlSize="lg"
              {...field}
              value={field.value}
              label="Business/Office Address"
              placeholder="Enter your full business address"
              maxLength={300}
              error={fieldState.error?.message}
              disabled={disabled}
            />
          )}
        />
        <div className="sm:col-span-2">
          <Controller
            control={control}
            name="logo"
            render={({ field }) => (
              <RegistrationFileUpload
                label="Business logo"
                kind="LOGO"
                value={field.value}
                onChange={field.onChange}
                accept={logoAccept}
                maxSize={5 * 1024 * 1024}
                description="JPG, JPEG, PNG up to 5 MB"
                disabled={disabled}
                preview={preview}
                onUploadingChange={(pending) => updatePending("logo", pending)}
              />
            )}
          />
        </div>
      </div>
      <div
        className={
          dashboard
            ? "space-y-6"
            : "space-y-6 lg:border-l lg:border-grey-50 lg:pl-12"
        }
      >
        <div>
          <h2 className="font-medium">Business registration documents</h2>
          <p className="mt-1 text-xs text-grey-400">
            Upload the documents required to verify your business.
          </p>
        </div>
        <Controller
          control={control}
          name="cacCertificate"
          render={({ field }) => (
            <RegistrationFileUpload
              label="CAC Certificate"
              kind="CAC_CERTIFICATE"
              value={field.value}
              onChange={field.onChange}
              accept={documentAccept}
              maxSize={10 * 1024 * 1024}
              description="Upload 1 supported file: PDF, DOC, DOCX, JPG or PNG. Max 10MB"
              caption="Certificate of business registration"
              variant="compact"
              disabled={disabled}
              preview={preview}
              reviewMessage={reviewMessage(
                field.value,
                registration?.business.documents.cacCertificate
              )}
              onUploadingChange={(pending) => updatePending("cac", pending)}
            />
          )}
        />
        <Controller
          control={control}
          name="vatCertificate"
          render={({ field }) => (
            <RegistrationFileUpload
              label="VAT Registration Certificate"
              kind="VAT_CERTIFICATE"
              value={field.value}
              onChange={field.onChange}
              accept={documentAccept}
              maxSize={10 * 1024 * 1024}
              description="Upload 1 supported file: PDF, DOC, DOCX, JPG or PNG. Max 10MB"
              caption="VAT registration document"
              variant="compact"
              disabled={disabled}
              preview={preview}
              reviewMessage={reviewMessage(
                field.value,
                registration?.business.documents.vatCertificate
              )}
              onUploadingChange={(pending) => updatePending("vat", pending)}
            />
          )}
        />
        <Controller
          control={control}
          name="ssaaLicense"
          render={({ field }) => (
            <RegistrationFileUpload
              label={
                dashboard
                  ? "State Signage and Advertisement Agencies (SSAAs) License"
                  : "State Signage and Advertisement Agencies License"
              }
              kind="SSAA_LICENSE"
              value={field.value}
              onChange={field.onChange}
              accept={documentAccept}
              maxSize={10 * 1024 * 1024}
              description="Upload 1 supported file: PDF, DOC, DOCX, JPG or PNG. Max 10MB"
              caption="SSAAs License"
              variant="compact"
              disabled={disabled}
              preview={preview}
              reviewMessage={reviewMessage(
                field.value,
                registration?.business.documents.ssaaLicense
              )}
              onUploadingChange={(pending) => updatePending("ssaa", pending)}
            />
          )}
        />
      </div>
      {pendingUploads.size > 0 && (
        <p className="text-sm text-muted-foreground lg:col-span-2">
          Wait for uploads to finish before continuing.
        </p>
      )}
    </div>
  )
}

function reviewMessage(
  current: PartnerRegistrationFile | null,
  saved: PartnerRegistrationFile | null | undefined
) {
  if (!current || current.fileUrl !== saved?.fileUrl) return undefined
  return saved.review?.message ?? saved.review?.reasonLabel ?? undefined
}
