import { createFormDraftStore } from "@vaad/hooks/form-draft"
import { get, set } from "react-hook-form"
import { z } from "zod"

import { type RegistrationStep, stepFields, steps } from "../constants/steps"
import {
  locationSchema,
  registrationFileSchema,
  type RegistrationFormValues,
} from "../schemas/registration"

type Field = (typeof stepFields)[RegistrationStep][number]
type Value = RegistrationFormValues["logo" | "locations" | "address"]
type Draft = Partial<Record<Field, { original: Value; value: Value }>>

export function registrationDraftStore(partnerId: string) {
  return createFormDraftStore(
    `partners:registration:${partnerId}`,
    (draft: Draft) => draft
  )
}

function durable(value: Value) {
  if (!value || typeof value === "string" || Array.isArray(value)) return value
  const { fileUrl, name, size, contentType, uploadedAt } = value
  return { fileUrl, url: fileUrl, name, size, contentType, uploadedAt }
}

function equal(a: Value, b: Value) {
  if (Array.isArray(a))
    return (
      Array.isArray(b) &&
      a.length === b.length &&
      a.every((item, index) => item === b[index])
    )
  if (a && typeof a === "object")
    return (
      !!b &&
      typeof b === "object" &&
      !Array.isArray(b) &&
      a.fileUrl === b.fileUrl
    )
  return a === b
}

function isPersistable(value: Value) {
  return (
    typeof value === "string" ||
    Array.isArray(value) ||
    uploadedFile.safeParse(value).success
  )
}

export function registrationChanges(
  base: RegistrationFormValues,
  values: RegistrationFormValues
) {
  const draft: Draft = {}
  for (const field of steps.flatMap((step) => [...stepFields[step]])) {
    const original: Value = get(base, field)
    const value: Value = get(values, field)
    if (equal(original, value)) continue
    if (![original, value].every(isPersistable)) continue
    draft[field] = { original: durable(original), value: durable(value) }
  }
  return draft
}

const uploadedFile = registrationFileSchema
  .extend({
    fileUrl: z
      .url({ protocol: /^https?$/ })
      .refine((url) => !url.includes("?")),
  })
  .nullable()

/** Reapply only edited fields, leaving unrelated server changes intact. */
export function restoreRegistration(
  base: RegistrationFormValues,
  draft: Draft | null
) {
  const values = structuredClone(base)
  let resume: RegistrationStep | undefined
  const conflicts: Field[] = []
  for (const step of steps) {
    for (const field of stepFields[step]) {
      const change = draft?.[field]
      if (!change) continue
      const server: Value = get(base, field)
      const schema =
        field === "locations"
          ? z.array(locationSchema)
          : typeof server === "string"
            ? z.string()
            : uploadedFile
      const parsed = schema.safeParse(change.value)
      if (!parsed.success || equal(server, parsed.data)) continue
      if (!equal(server, change.original)) conflicts.push(field)
      set(values, field, durable(parsed.data))
      resume ??= step
    }
  }
  return { values, resume, conflicts }
}
