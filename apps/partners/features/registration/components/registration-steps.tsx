import { Button } from "@vaad/ui/components/button"
import { Fragment } from "react"

import { steps } from "../constants/steps"
const labels = {
  "business-information": "Business Information",
  "contact-information": "Contact Persons Information",
  "business-location": "Business Location",
}
export type RegistrationStepsProps = {
  index: number
  disabled: boolean
  onSelect: (step: (typeof steps)[number]) => void
}
export function RegistrationSteps({
  index,
  disabled,
  onSelect,
}: RegistrationStepsProps) {
  return (
    <nav
      aria-label="Registration steps"
      className="mx-auto mb-6 flex max-w-192 items-center justify-center gap-2 sm:gap-3"
    >
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && <span className="h-px max-w-42 flex-1 bg-grey-300" />}
          <Button
            type="button"
            disabled={disabled}
            variant={i === index ? "default" : "muted"}
            size="circle"
            aria-current={i === index ? "step" : undefined}
            aria-label={labels[step]}
            onClick={() => onSelect(step)}
          >
            0{i + 1}
          </Button>
          {i === index && (
            <span className="hidden text-sm sm:inline">{labels[step]}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
