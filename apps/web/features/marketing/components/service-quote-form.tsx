"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  FormField,
  SelectField,
  TextField,
} from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { StartDatePicker } from "@vaad/ui/components/start-date-picker"
import { Textarea } from "@vaad/ui/components/textarea"
import { Controller, useForm, useWatch } from "react-hook-form"

import {
  campaignBudgets,
  campaignDurations,
  campaignObjectives,
  campaignTimings,
  serviceLocations,
  serviceMediaTypes,
} from "../constants/service-quote"
import { useSubmitServiceQuote } from "../hooks/mutations/use-submit-service-quote"
import {
  emptyServiceQuote,
  type ServiceQuote,
  serviceQuoteSchema,
} from "../schemas/service-quote"

const asOptions = (values: readonly string[]) =>
  values.map((value) => ({ label: value, value }))

const mediaTypeOptions = asOptions(serviceMediaTypes)
const locationOptions = asOptions(serviceLocations)
const objectiveOptions = asOptions(campaignObjectives)
const budgetOptions = asOptions(campaignBudgets)
const timingOptions = asOptions(campaignTimings)
const durationOptions = asOptions(campaignDurations)

/** Shared schema-backed quote form used by the four media service pages. */
export function ServiceQuoteForm({
  defaultMediaType,
}: {
  defaultMediaType?: ServiceQuote["mediaType"]
}) {
  const form = useForm<ServiceQuote>({
    resolver: zodResolver(serviceQuoteSchema),
    defaultValues: {
      ...emptyServiceQuote,
      mediaType: defaultMediaType ?? emptyServiceQuote.mediaType,
    },
  })
  const submit = useSubmitServiceQuote()
  const { register, control, handleSubmit, formState } = form
  const brandNameField = register("brandName")
  const objective = useWatch({ control, name: "campaignObjective" })
  const duration = useWatch({ control, name: "campaignDuration" })

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) =>
        submit.mutate(values, {
          onSuccess: () =>
            form.reset({
              ...emptyServiceQuote,
              mediaType: defaultMediaType ?? emptyServiceQuote.mediaType,
            }),
        })
      )}
      className="rounded-3xl border border-border/70 bg-surface-600/10 p-3 sm:p-5 md:p-8"
    >
      <header className="mb-6 border-b border-border pb-5">
        <h2 className="text-xl font-semibold">Get a Quick Quote</h2>
        <div aria-hidden="true" className="mt-3 h-0.5 w-8 bg-primary" />
        <p className="mt-2 text-sm text-muted-foreground">
          Tell us about your campaign and we’ll help find the right fit.
        </p>
      </header>

      <div className="bg-white p-2 md:p-5">
        <div className="grid gap-x-6 gap-y-3 sm:gap-y-5 md:grid-cols-2">
          <TextField
            label="Brand/Company Name"
            placeholder="Brand or company name"
            error={formState.errors.brandName?.message}
            {...brandNameField}
            onChange={(event) => {
              brandNameField.onChange(event)
              if (!formState.touchedFields.contactCompany) {
                form.setValue("contactCompany", event.currentTarget.value, {
                  shouldDirty: true,
                })
              }
            }}
          />
          <Controller
            name="locationScope"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Location/Scope"
                value={field.value}
                options={locationOptions}
                onChange={field.onChange}
                error={formState.errors.locationScope?.message}
                placeholder="Select location or scope"
              />
            )}
          />
          <TextField
            label="Company Address"
            placeholder="Company address"
            error={formState.errors.companyAddress?.message}
            {...register("companyAddress")}
          />
          <TextField
            label="Target Audience"
            placeholder="Target audience"
            error={formState.errors.targetAudience?.message}
            {...register("targetAudience")}
          />
          <Controller
            name="campaignObjective"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Campaign Objective"
                value={field.value}
                options={objectiveOptions}
                onChange={field.onChange}
                error={formState.errors.campaignObjective?.message}
              />
            )}
          />
          <Controller
            name="commencementDate"
            control={control}
            render={({ field }) => (
              <FormField
                label="Commencement Date"
                error={formState.errors.commencementDate?.message}
              >
                {(id) => (
                  <StartDatePicker
                    id={id}
                    value={dateFromIso(field.value)}
                    onChange={(date) => field.onChange(toIsoDate(date))}
                    placeholder="Commencement date"
                    invalid={!!formState.errors.commencementDate}
                  />
                )}
              </FormField>
            )}
          />
          <Controller
            name="campaignBudget"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Campaign Budget"
                value={field.value}
                options={budgetOptions}
                onChange={field.onChange}
                error={formState.errors.campaignBudget?.message}
              />
            )}
          />
          <TextField
            label="Deliverables/KPIs"
            placeholder="Deliverables or KPIs"
            error={formState.errors.deliverables?.message}
            {...register("deliverables")}
          />
          <Controller
            name="campaignTiming"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Campaign Timing"
                value={field.value}
                options={timingOptions}
                onChange={field.onChange}
                error={formState.errors.campaignTiming?.message}
              />
            )}
          />
          <Controller
            name="campaignDuration"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Campaign Duration"
                value={field.value}
                options={durationOptions}
                onChange={field.onChange}
                error={formState.errors.campaignDuration?.message}
              />
            )}
          />
          <TextField
            label="Desired Consumer Action"
            placeholder="Desired consumer action"
            error={formState.errors.desiredConsumerAction?.message}
            {...register("desiredConsumerAction")}
          />
          <Controller
            name="mediaType"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Media Type"
                value={field.value}
                options={mediaTypeOptions}
                onChange={field.onChange}
                error={formState.errors.mediaType?.message}
              />
            )}
          />
          {objective === "Other" && (
            <TextField
              label="Specify Campaign Objective"
              placeholder="Campaign objective"
              error={formState.errors.campaignObjectiveOther?.message}
              {...register("campaignObjectiveOther")}
            />
          )}
          {duration === "Other" && (
            <TextField
              label="Specify Campaign Duration"
              placeholder="Campaign duration"
              error={formState.errors.campaignDurationOther?.message}
              {...register("campaignDurationOther")}
            />
          )}
          <div className="md:col-span-2">
            <FormField
              label="Campaign Details/Description"
              error={formState.errors.campaignDetails?.message}
            >
              {(id) => (
                <Textarea
                  id={id}
                  placeholder="Campaign details or description"
                  aria-invalid={!!formState.errors.campaignDetails}
                  {...register("campaignDetails")}
                />
              )}
            </FormField>
          </div>
        </div>

        <div className="mt-7 border-t border-border pt-6">
          <h3 className="font-semibold">Contact Details</h3>
          <div className="mt-4 grid gap-x-6 gap-y-3 sm:gap-y-5 md:grid-cols-2">
            <TextField
              label="Name"
              placeholder="Name"
              autoComplete="name"
              error={formState.errors.contactName?.message}
              {...register("contactName")}
            />
            <TextField
              label="Company"
              placeholder="Company"
              autoComplete="organization"
              error={formState.errors.contactCompany?.message}
              {...register("contactCompany")}
            />
            <TextField
              label="Phone/WhatsApp"
              placeholder="Phone/WhatsApp"
              type="tel"
              autoComplete="tel"
              error={formState.errors.phoneNumber?.message}
              {...register("phoneNumber")}
            />
            <TextField
              label="Email Address"
              placeholder="Email address"
              type="email"
              autoComplete="email"
              error={formState.errors.email?.message}
              {...register("email")}
            />
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-end gap-3 pt-1 sm:pt-5 md:flex-row">
          {/* <Button
            type="button"
            variant="outline"
            disabled={submit.isPending}
            onClick={() =>
              form.reset({ ...emptyServiceQuote, mediaType: defaultMediaType })
            }
          >
            Cancel
          </Button> */}
          <LoadingButton type="submit" pending={submit.isPending}>
            Submit
          </LoadingButton>
        </div>
      </div>
    </form>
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
