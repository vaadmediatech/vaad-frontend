"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useSingleFileUpload } from "@vaad/hooks"
import { isFileWithinSizeLimit, isImageFile } from "@vaad/lib"
import { AvatarUpload } from "@vaad/ui/components/avatar-upload"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { FormField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Textarea } from "@vaad/ui/components/textarea"
import { getInitials } from "@vaad/ui/lib/utils"
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { useUpdateAdminProfile } from "../hooks/mutations/use-admin-profile-actions"
import { adminProfileSchema, type AdminProfileValues } from "../schemas/profile"
import type { AdminProfile } from "../types"

export function PersonalInformationForm({
  profile,
}: {
  profile: AdminProfile
}) {
  const mutation = useUpdateAdminProfile()
  const avatarUpload = useSingleFileUpload()
  const form = useForm<AdminProfileValues>({
    resolver: zodResolver(adminProfileSchema),
    mode: "onChange",
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      phoneNumber: profile.phoneNumber ?? "",
      bio: profile.bio ?? "",
      avatarUrl: profile.avatarUrl ?? "",
    },
  })
  const [selectionError, setSelectionError] = useState<string | null>(null)
  const avatarValue = useWatch({ control: form.control, name: "avatarUrl" })
  const uploadFile = avatarUpload.file
  const displayedAvatar =
    uploadFile?.previewUrl ??
    uploadFile?.url ??
    (form.formState.dirtyFields.avatarUrl
      ? avatarValue
      : (profile.avatar ?? avatarValue))

  async function chooseAvatar(file: File) {
    setSelectionError(null)
    if (!isImageFile(file.type)) {
      setSelectionError("Choose an image file.")
      return
    }
    if (!isFileWithinSizeLimit(file)) {
      setSelectionError("Choose a smaller image file.")
      return
    }
    try {
      const uploaded = await avatarUpload.upload(file)
      if (uploaded?.url)
        form.setValue("avatarUrl", uploaded.url, {
          shouldDirty: true,
          shouldValidate: true,
        })
    } catch {
      // Keep the local preview and allow a retry or another selection.
    }
  }

  async function retryAvatarUpload() {
    try {
      const uploaded = await avatarUpload.retry()
      if (uploaded?.url)
        form.setValue("avatarUrl", uploaded.url, {
          shouldDirty: true,
          shouldValidate: true,
        })
    } catch {
      // Keep the upload error visible so the user can retry again.
    }
  }

  const submit = form.handleSubmit(async (values) => {
    if (avatarUpload.isUploading) return
    try {
      const saved = await mutation.mutateAsync({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        phoneNumber: values.phoneNumber.trim() || null,
        bio: values.bio.trim() || null,
        avatarUrl: values.avatarUrl || null,
      })
      form.reset({
        firstName: saved.firstName,
        lastName: saved.lastName,
        phoneNumber: saved.phoneNumber ?? "",
        bio: saved.bio ?? "",
        avatarUrl: saved.avatarUrl ?? "",
      })
      avatarUpload.clear()
    } catch {
      // Keep the edited values available for retry.
    }
  })

  function cancelChanges() {
    form.reset({
      firstName: profile.firstName,
      lastName: profile.lastName,
      phoneNumber: profile.phoneNumber ?? "",
      bio: profile.bio ?? "",
      avatarUrl: profile.avatarUrl ?? "",
    })
    avatarUpload.clear()
    setSelectionError(null)
  }

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Personal Information" />
      <DashboardSectionContent>
        <form noValidate onSubmit={submit} className="space-y-5">
          <div className="flex flex-col items-start gap-2">
            <AvatarUpload
              src={displayedAvatar}
              fallback={getInitials(`${profile.firstName} ${profile.lastName}`)}
              progress={
                uploadFile?.status === "uploading" ? uploadFile.progress : null
              }
              disabled={avatarUpload.isUploading || mutation.isPending}
              onSelect={(file) => void chooseAvatar(file)}
              onRemove={
                uploadFile
                  ? () => {
                      avatarUpload.clear()
                      form.setValue("avatarUrl", "", { shouldDirty: true })
                      setSelectionError(null)
                    }
                  : undefined
              }
            />
            {selectionError && (
              <p role="alert" className="text-sm text-destructive">
                {selectionError}
              </p>
            )}
            {uploadFile?.status === "error" && (
              <div
                className="flex flex-wrap items-center gap-2 text-sm text-destructive"
                role="alert"
              >
                <span>{uploadFile.error ?? "Photo upload failed."}</span>
                <Button
                  type="button"
                  variant="link"
                  onClick={() => void retryAvatarUpload()}
                >
                  Try again
                </Button>
              </div>
            )}
          </div>

          <div className="grid min-w-0 gap-x-4 gap-y-4 sm:grid-cols-2">
            <FormField
              label="First name"
              error={form.formState.errors.firstName?.message}
            >
              {(id) => (
                <Input
                  id={id}
                  {...form.register("firstName")}
                  aria-invalid={!!form.formState.errors.firstName}
                />
              )}
            </FormField>
            <FormField
              label="Last name"
              error={form.formState.errors.lastName?.message}
            >
              {(id) => (
                <Input
                  id={id}
                  {...form.register("lastName")}
                  aria-invalid={!!form.formState.errors.lastName}
                />
              )}
            </FormField>
            <FormField label="Email">
              {(id) => <Input id={id} value={profile.email} disabled />}
            </FormField>
            <FormField
              label="Phone number"
              error={form.formState.errors.phoneNumber?.message}
            >
              {(id) => (
                <Input
                  id={id}
                  type="tel"
                  placeholder="+234…"
                  {...form.register("phoneNumber")}
                  aria-invalid={!!form.formState.errors.phoneNumber}
                />
              )}
            </FormField>
            <FormField label="User ID">
              {(id) => <Input id={id} value={profile.userId} disabled />}
            </FormField>
            <FormField label="Role">
              {(id) => <Input id={id} value={profile.role.name} disabled />}
            </FormField>
            <div className="sm:col-span-2">
              <FormField label="Bio" error={form.formState.errors.bio?.message}>
                {(id) => (
                  <Textarea
                    id={id}
                    rows={5}
                    className="min-h-25"
                    placeholder="Write a bio"
                    {...form.register("bio")}
                    aria-invalid={!!form.formState.errors.bio}
                  />
                )}
              </FormField>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2 pt-4">
            {mutation.isError && (
              <p
                role="alert"
                className="mr-auto self-center text-sm text-destructive"
              >
                Could not save your profile. Your changes are still here.
              </p>
            )}
            <Button
              type="button"
              variant="outline"
              disabled={
                (!form.formState.isDirty && !uploadFile) ||
                mutation.isPending ||
                avatarUpload.isUploading
              }
              onClick={cancelChanges}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={mutation.isPending}
              disabled={
                !form.formState.isDirty ||
                !form.formState.isValid ||
                avatarUpload.isUploading ||
                uploadFile?.status === "error"
              }
            >
              Save changes
            </LoadingButton>
          </div>
        </form>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
