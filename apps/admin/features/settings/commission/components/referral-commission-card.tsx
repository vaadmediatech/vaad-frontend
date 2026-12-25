"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@vaad/ui/components/card"
import { NumberField, SelectField } from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Switch } from "@vaad/ui/components/switch"
import { useEffect, useId } from "react"
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form"

import { getReferralRewardPreview } from "../lib/preview"
import {
  referralRewardSchema,
  type ReferralRewardValues,
} from "../schemas/commission"
import type {
  CommissionOptions,
  ReferralReward,
  ReferralRewardInput,
} from "../types"
import { CommissionPreview } from "./commission-preview"

export function ReferralCommissionCard({
  reward,
  options,
  platformCommission,
  canManage,
  pending,
  onSave,
}: {
  reward: ReferralReward
  options: CommissionOptions
  platformCommission: number
  canManage: boolean
  pending: boolean
  onSave: (input: ReferralRewardInput) => Promise<unknown>
}) {
  const form = useForm<ReferralRewardValues>({
    resolver: zodResolver(referralRewardSchema),
    mode: "onChange",
    defaultValues: {
      enabled: reward.enabled,
      rewardType: reward.rewardType,
      rewardValue: reward.rewardValue,
      calculatedOn: reward.calculatedOn,
      earnedOn: reward.earnedOn,
    },
  })
  const values = useWatch({ control: form.control }) as ReferralRewardValues
  const enabledId = useId()
  const preview = form.formState.isDirty
    ? getReferralRewardPreview(values, platformCommission)
    : reward.preview

  useEffect(() => {
    if (!form.formState.isDirty) {
      form.reset({
        enabled: reward.enabled,
        rewardType: reward.rewardType,
        rewardValue: reward.rewardValue,
        calculatedOn: reward.calculatedOn,
        earnedOn: reward.earnedOn,
      })
    }
  }, [form, reward])

  async function toggleEnabled(enabled: boolean) {
    if (reward.enabled && !enabled) {
      try {
        await onSave({ enabled: false })
        form.reset({ ...values, enabled: false })
      } catch {
        // Keep the persisted enabled state if the toggle request fails.
      }
      return
    }
    form.setValue("enabled", enabled, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSave({
        enabled: values.enabled,
        rewardType: values.rewardType,
        rewardValue: values.rewardValue,
        calculatedOn: values.calculatedOn,
        earnedOn: values.earnedOn,
      })
      form.reset(values)
    } catch {
      // Keep the form values available after a failed request.
    }
  })

  return (
    <Card>
      <CardHeader>
        <div className="w-full border-b pb-3">
          <CardTitle>Referral Commission</CardTitle>
          <CardDescription>
            Set the reward an eligible referrer receives when they refer a
            customer to the platform.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={submit} className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor={enabledId} className="text-sm font-medium">
                Enable referral rewards
              </label>
              <Switch
                id={enabledId}
                checked={values.enabled}
                disabled={!canManage || pending}
                onCheckedChange={(checked) => void toggleEnabled(checked)}
                aria-label="Enable referral rewards"
              />
            </div>
            {values.enabled && (
              <>
                <fieldset
                  disabled={!canManage || pending}
                  className="space-y-6"
                >
                  <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                    <Controller
                      control={form.control}
                      name="rewardType"
                      render={({ field }) => (
                        <SelectField
                          label="Reward type"
                          value={field.value}
                          onChange={field.onChange}
                          options={Object.entries(options.amountType).map(
                            ([value, label]) => ({ value, label })
                          )}
                        />
                      )}
                    />
                    <Controller
                      control={form.control}
                      name="rewardValue"
                      render={({ field }) => (
                        <NumberField
                          label="Reward value"
                          value={field.value}
                          onChange={field.onChange}
                          error={form.formState.errors.rewardValue?.message}
                          prefix={
                            values.rewardType === "PERCENTAGE" ? "%" : "₦"
                          }
                        />
                      )}
                    />
                    <Controller
                      control={form.control}
                      name="calculatedOn"
                      render={({ field }) => (
                        <SelectField
                          label="Calculate percentage on"
                          value={field.value}
                          onChange={field.onChange}
                          options={Object.entries(options.referralBase).map(
                            ([value, label]) => ({ value, label })
                          )}
                        />
                      )}
                    />
                    <Controller
                      control={form.control}
                      name="earnedOn"
                      render={({ field }) => (
                        <SelectField
                          label="When is the reward earned?"
                          value={field.value}
                          onChange={field.onChange}
                          options={Object.entries(options.referralTrigger).map(
                            ([value, label]) => ({ value, label })
                          )}
                        />
                      )}
                    />
                  </div>
                  <p className="-mt-3 text-xs text-muted-foreground">
                    Only issue the reward when the selected eligibility
                    condition is met.
                  </p>
                </fieldset>
                <CommissionPreview
                  title="Reward preview"
                  borderClassName="border-t"
                  rows={[
                    { label: "Referral reward", value: preview.referralReward },
                  ]}
                />
                <div className="flex justify-end gap-2">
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
                      !canManage ||
                      !form.formState.isDirty ||
                      !form.formState.isValid
                    }
                    loadingText="Saving…"
                  >
                    Save changes
                  </LoadingButton>
                </div>
              </>
            )}
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  )
}
