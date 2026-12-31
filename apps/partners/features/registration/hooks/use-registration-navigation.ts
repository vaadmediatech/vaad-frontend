import { useMultiStepForm } from "@vaad/hooks/use-multi-step-form"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect } from "react"

import { type RegistrationStep, steps } from "../constants/steps"

export function useRegistrationNavigation(resume: RegistrationStep | null) {
  const [step, setStep] = useQueryState("step", parseAsStringLiteral(steps))
  useEffect(() => {
    if (!step && resume) void setStep(resume, { history: "replace" })
  }, [step, resume, setStep])
  return useMultiStepForm({
    steps,
    value: step ?? resume ?? steps[0],
    onChange: (next) => void setStep(next, { history: "push" }),
  })
}
