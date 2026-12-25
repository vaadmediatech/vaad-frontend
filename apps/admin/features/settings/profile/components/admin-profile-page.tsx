"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMultipleFileUpload } from "@vaad/hooks"
import { Avatar, AvatarFallback, AvatarImage } from "@vaad/ui/components/avatar"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { FormField } from "@vaad/ui/components/form-field"
import { Input } from "@vaad/ui/components/input"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { PasswordInput } from "@vaad/ui/components/password-input"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { Textarea } from "@vaad/ui/components/textarea"
import { getInitials } from "@vaad/ui/lib/utils"
import { PencilIcon, XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { adminRoutes } from "@/constants/navigation"

import {
  useChangeAdminPassword,
  useUpdateAdminProfile,
} from "../hooks/mutations/use-admin-profile-actions"
import { useAdminProfile } from "../hooks/queries/use-admin-profile"
import {
  adminProfileSchema,
  type AdminProfileValues,
  changeAdminPasswordSchema,
  type ChangeAdminPasswordValues,
} from "../schemas/profile"
import type { AdminProfile } from "../types"

export function AdminProfilePage() {
  const profile = useAdminProfile()

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Admin Profile"
        backHref={adminRoutes.settings}
      />
      {profile.isPending ? (
        <ProfileSkeleton />
      ) : profile.isError || !profile.data ? (
        <DashboardSection variant="outlined">
          <DashboardSectionContent>
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm text-destructive">
                We couldn’t load your profile. Please try again.
              </p>
              <Button variant="outline" onClick={() => void profile.refetch()}>
                Retry
              </Button>
            </div>
          </DashboardSectionContent>
        </DashboardSection>
      ) : (
        <div className="space-y-4">
          <PersonalInformationCard profile={profile.data} />
          <PasswordSecurityCard />
        </div>
      )}
    </div>
  )
}

function PersonalInformationCard({ profile }: { profile: AdminProfile }) {
  const mutation = useUpdateAdminProfile()
  const upload = useMultipleFileUpload({
    initialUrls: profile.avatarUrl ? [profile.avatarUrl] : [],
  })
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
  const fileInput = useRef<HTMLInputElement>(null)
  const [selectionError, setSelectionError] = useState<string | null>(null)
  const uploadFile = upload.files.at(-1)
  const hasNewUpload = uploadFile?.source instanceof File
  const uploadUrl =
    uploadFile?.status === "complete" ? uploadFile.url : undefined
  const avatarValue = useWatch({ control: form.control, name: "avatarUrl" })
  const displayedAvatar = uploadUrl ?? avatarValue
  const { setValue } = form

  useEffect(() => {
    if (uploadFile?.status === "complete" && uploadFile.url)
      setValue("avatarUrl", uploadFile.url, {
        shouldDirty: true,
        shouldValidate: true,
      })
  }, [setValue, uploadFile?.id, uploadFile?.status, uploadFile?.url])

  const submit = form.handleSubmit(async (values) => {
    if (upload.isUploading) return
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
      upload.replaceUrls(saved.avatarUrl ? [saved.avatarUrl] : [])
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
    upload.replaceUrls(profile.avatarUrl ? [profile.avatarUrl] : [])
    setSelectionError(null)
  }

  function chooseAvatar(file?: File) {
    setSelectionError(null)
    if (!file) return
    if (!file.type.startsWith("image/")) {
      setSelectionError("Choose an image file.")
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setSelectionError("Choose an image smaller than 5 MB.")
      return
    }
    upload.files.forEach((item) => upload.remove(item.id))
    upload.addFiles([file])
  }

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Personal Information" />
      <DashboardSectionContent>
        <form noValidate onSubmit={submit} className="space-y-5">
          <div className="flex flex-col items-start gap-2">
            <div className="relative">
              <Avatar size="xl">
                {displayedAvatar && (
                  <AvatarImage src={displayedAvatar} alt="Profile photo" />
                )}
                <AvatarFallback>
                  {getInitials(`${profile.firstName} ${profile.lastName}`)}
                </AvatarFallback>
              </Avatar>
              <Button
                type="button"
                size="icon-sm"
                aria-label="Change profile photo"
                className="absolute -top-1 -right-1"
                disabled={upload.isUploading || mutation.isPending}
                onClick={() => fileInput.current?.click()}
              >
                <PencilIcon aria-hidden="true" />
              </Button>
              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Choose a profile photo"
                onChange={(event) => {
                  chooseAvatar(event.currentTarget.files?.[0])
                  event.currentTarget.value = ""
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              JPG, PNG or other image up to 5 MB
            </p>
            {displayedAvatar && (
              <Button
                type="button"
                variant="link"
                disabled={upload.isUploading || mutation.isPending}
                onClick={() => {
                  upload.clear()
                  form.setValue("avatarUrl", "", { shouldDirty: true })
                  setSelectionError(null)
                }}
              >
                <XIcon aria-hidden="true" /> Remove photo
              </Button>
            )}
            {selectionError && (
              <p role="alert" className="text-sm text-destructive">
                {selectionError}
              </p>
            )}
            {uploadFile?.status === "uploading" && (
              <div className="w-full max-w-xs space-y-1.5" aria-live="polite">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Uploading photo</span>
                  <span>{Math.round(uploadFile.progress)}%</span>
                </div>
                <progress
                  aria-label="Profile photo upload"
                  className="h-1.5 w-full accent-primary"
                  value={uploadFile.progress}
                  max={100}
                />
              </div>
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
                  onClick={() => upload.retry(uploadFile.id)}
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
                    rows={3}
                    placeholder="Write a bio"
                    {...form.register("bio")}
                    aria-invalid={!!form.formState.errors.bio}
                  />
                )}
              </FormField>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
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
                (!form.formState.isDirty && !hasNewUpload) || mutation.isPending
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
                upload.isUploading ||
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

function PasswordSecurityCard() {
  const mutation = useChangeAdminPassword()
  const form = useForm<ChangeAdminPasswordValues>({
    resolver: zodResolver(changeAdminPasswordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(values)
      form.reset()
    } catch {
      // Keep the entered values available for retry.
    }
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Password & Security" />
      <DashboardSectionContent>
        <form noValidate onSubmit={submit} className="space-y-4">
          <h3 className="text-sm font-semibold">Change Password</h3>
          <FormField
            label="Old password"
            error={form.formState.errors.currentPassword?.message}
          >
            {(id) => (
              <PasswordInput
                id={id}
                autoComplete="current-password"
                {...form.register("currentPassword")}
                aria-invalid={!!form.formState.errors.currentPassword}
              />
            )}
          </FormField>
          <FormField
            label="New password"
            error={form.formState.errors.newPassword?.message}
          >
            {(id) => (
              <PasswordInput
                id={id}
                autoComplete="new-password"
                {...form.register("newPassword")}
                aria-invalid={!!form.formState.errors.newPassword}
              />
            )}
          </FormField>
          <FormField
            label="Confirm password"
            error={form.formState.errors.confirmPassword?.message}
          >
            {(id) => (
              <PasswordInput
                id={id}
                autoComplete="new-password"
                {...form.register("confirmPassword")}
                aria-invalid={!!form.formState.errors.confirmPassword}
              />
            )}
          </FormField>
          <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
            {mutation.isError && (
              <p
                role="alert"
                className="mr-auto self-center text-sm text-destructive"
              >
                Could not change your password. Your values are still here; try
                again.
              </p>
            )}
            <Button
              type="button"
              variant="outline"
              disabled={!form.formState.isDirty || mutation.isPending}
              onClick={() => form.reset()}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={mutation.isPending}
              disabled={!form.formState.isDirty || !form.formState.isValid}
            >
              Save
            </LoadingButton>
          </div>
        </form>
      </DashboardSectionContent>
    </DashboardSection>
  )
}

function ProfileSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading profile" aria-busy="true">
      {[0, 1].map((card) => (
        <DashboardSection key={card} variant="outlined">
          <DashboardSectionHeader title={<Skeleton className="h-5 w-44" />} />
          <DashboardSectionContent>
            <div className="space-y-4">
              <Skeleton className="h-20 w-20" />
              <div className="grid gap-4 sm:grid-cols-2">
                {[0, 1, 2, 3, 4, 5].map((field) => (
                  <Skeleton key={field} className="h-10" />
                ))}
              </div>
            </div>
          </DashboardSectionContent>
        </DashboardSection>
      ))}
    </div>
  )
}
