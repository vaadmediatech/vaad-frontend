import { useEffect, useState } from "react"
import { get, set, type UseFormReturn } from "react-hook-form"

import {
  firstIncompleteStep,
  type RegistrationStep,
  stepFields,
} from "../constants/steps"
import {
  type RegistrationFormValues,
  registrationValuesFromResponse,
} from "../schemas/registration"
import {
  registrationChanges,
  registrationDraftStore,
  restoreRegistration,
} from "../store/registration-draft"
import type { PartnerRegistrationResponse } from "../types"

export function useRegistrationDraft(
  form: UseFormReturn<RegistrationFormValues>,
  registration: PartnerRegistrationResponse,
  preview: boolean
) {
  const [store] = useState(() =>
    preview ? null : registrationDraftStore(registration.partnerId)
  )
  const [resume, setResume] = useState<RegistrationStep | null>(
    preview ? "business-information" : null
  )
  const [conflicts, setConflicts] = useState<
    ReturnType<typeof restoreRegistration>["conflicts"]
  >([])
  const { reset, subscribe, getValues } = form

  useEffect(() => {
    if (!store) return
    let active = true
    let unsubscribe: (() => void) | undefined
    const base = registrationValuesFromResponse(registration)
    async function hydrate() {
      if (!store) return
      await store.persist.rehydrate()
      if (!active) return
      const restored = restoreRegistration(base, store.getState().draft)
      reset(base)
      reset(restored.values, { keepDefaultValues: true })
      setConflicts(restored.conflicts)
      setResume(restored.resume ?? firstIncompleteStep(registration))
      const persist = (values: RegistrationFormValues) => {
        const draft = registrationChanges(base, values)
        if (Object.keys(draft).length) store?.getState().save(draft)
        else store?.getState().clear()
      }
      if (!restored.conflicts.length) persist(restored.values)
      unsubscribe = subscribe({
        formState: { values: true },
        callback: ({ values }) => persist(values),
      })
    }
    void hydrate()
    return () => {
      active = false
      unsubscribe?.()
    }
  }, [registration, reset, store, subscribe])

  function resolve(useServer: boolean) {
    const values = structuredClone(getValues())
    const base = registrationValuesFromResponse(registration)
    if (useServer)
      for (const field of conflicts) set(values, field, get(base, field))
    reset(values, { keepDefaultValues: true })
    setConflicts([])
  }

  function saved(
    step: RegistrationStep,
    response: PartnerRegistrationResponse
  ) {
    if (!store) return
    const base = registrationValuesFromResponse(response)
    // Only the saved section is acknowledged. Reconcile other edits against
    // the response so unrelated changes from another device stay visible.
    const pending = { ...store.getState().draft }
    for (const field of stepFields[step]) delete pending[field]
    const restored = restoreRegistration(base, pending)
    reset(base)
    reset(restored.values, { keepDefaultValues: true })
    setConflicts(restored.conflicts)
    if (Object.keys(pending).length) store.getState().save(pending)
    else store.getState().clear()
    return restored.resume
  }
  return {
    resume,
    conflicts,
    resolve,
    saved,
    clear: () => store?.getState().clear(),
  }
}
