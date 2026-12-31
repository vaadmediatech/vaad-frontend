"use client"
import type { UseFormReturn } from "react-hook-form"

import type { steps } from "../constants/steps"
import {
  type RegistrationFormValues,
  registrationValuesFromResponse,
  toBusinessPatch,
  toContactsPatch,
  toLocationsPatch,
} from "../schemas/registration"
import type { PartnerRegistrationResponse } from "../types"
import { useSaveBusiness } from "./mutations/use-save-business"
import { useSaveContacts } from "./mutations/use-save-contacts"
import { useSaveLocations } from "./mutations/use-save-locations"
import { useSubmitRegistration } from "./mutations/use-submit-registration"
export function useRegistrationSave(
  form: UseFormReturn<RegistrationFormValues>,
  registration: PartnerRegistrationResponse,
  currentStep: (typeof steps)[number],
  preview: boolean
) {
  const saveBusiness = useSaveBusiness()
  const saveContacts = useSaveContacts()
  const saveLocations = useSaveLocations()
  const submitRegistration = useSubmitRegistration()
  const isPending =
    saveBusiness.isPending ||
    saveContacts.isPending ||
    saveLocations.isPending ||
    submitRegistration.isPending

  async function saveCurrentStep() {
    if (preview) return registration
    const values = form.getValues()
    if (currentStep === "business") {
      const patch = toBusinessPatch(values, registration)
      if (Object.keys(patch).length) {
        const saved = await saveBusiness.mutateAsync(patch)
        const updated = registrationValuesFromResponse(saved)
        form.setValue("logo", updated.logo)
        form.setValue("cacCertificate", updated.cacCertificate)
        form.setValue("vatCertificate", updated.vatCertificate)
        form.setValue("ssaaLicense", updated.ssaaLicense)
        return saved
      }
    }
    if (currentStep === "contacts") {
      const patch = toContactsPatch(values, registration)
      if (Object.keys(patch).length) {
        const saved = await saveContacts.mutateAsync(patch)
        return saved
      }
    }
    if (currentStep === "locations") {
      const patch = toLocationsPatch(values, registration)
      if (patch) {
        const saved = await saveLocations.mutateAsync(patch)
        return saved
      }
    }
    return registration
  }

  return { saveCurrentStep, isPending, submitRegistration }
}
