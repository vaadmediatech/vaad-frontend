"use client"

import { zodResolver } from "@hookform/resolvers/zod"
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
import { getInitials } from "@vaad/ui/lib/utils"
import { useForm } from "react-hook-form"

import { profileFormSchema, type ProfileFormValues } from "../schemas/profile"

export type PersonalInformationFormProps = {
  profile: ProfileFormValues & { email: string; avatarUrl?: string | null }
  onSave?: (values: ProfileFormValues) => Promise<void>
  onAvatarSelect?: (file: File) => void | Promise<void>
  pending?: boolean
}

export function PersonalInformationForm({
  profile,
  onSave,
  onAvatarSelect,
  pending = false,
}: PersonalInformationFormProps) {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    mode: "onChange",
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      phoneNumber: profile.phoneNumber,
    },
  })
  const submit = form.handleSubmit(async (values) => {
    if (!onSave) return

    try {
      await onSave(values)
      form.reset(values)
    } catch {
      // Preserve the entered values so the user can retry.
    }
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Personal Information" />
      <DashboardSectionContent>
        <form noValidate onSubmit={submit} className="space-y-5">
          <AvatarUpload
            src={profile.avatarUrl}
            fallback={getInitials(`${profile.firstName} ${profile.lastName}`)}
            disabled={pending || !onAvatarSelect}
            onSelect={(file) => void onAvatarSelect?.(file)}
          />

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
              {(id) => (
                <Input id={id} type="email" value={profile.email} disabled />
              )}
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
          </div>

          <div className="flex flex-wrap justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={!form.formState.isDirty || pending}
              onClick={() => form.reset()}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              pending={pending}
              disabled={
                !onSave || !form.formState.isDirty || !form.formState.isValid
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
