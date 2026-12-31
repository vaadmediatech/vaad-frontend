"use client"
import type { UseFormReturn } from "react-hook-form"

import type { RegistrationStep } from "../constants/steps"
import {
  type RegistrationFormValues,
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
  currentStep: RegistrationStep,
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
    if (currentStep === "business-information") {
      const patch = toBusinessPatch(values, registration)
      if (Object.keys(patch).length) {
        return saveBusiness.mutateAsync(patch)
      }
    }
    if (currentStep === "contact-information") {
      const patch = toContactsPatch(values, registration)
      if (
        registration.contacts.primaryContact &&
        !values.primaryContact.fullName.trim()
      ) {
        form.setError("primaryContact.fullName", {
          message: "A saved primary contact cannot be removed.",
        })
        throw new Error("Enter a primary contact before saving.")
      }
      if (Object.keys(patch).length) {
        return saveContacts.mutateAsync(patch)
      }
    }
    if (currentStep === "business-location") {
      const patch = toLocationsPatch(values, registration)
      if (patch) {
        return saveLocations.mutateAsync(patch)
      }
    }
    return registration
  }

  return { saveCurrentStep, isPending, submitRegistration }
}
