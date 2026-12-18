"use client"

import { useState } from "react"

export function getStepNavigation<T extends string>(
  steps: readonly T[],
  current: T
) {
  const index = steps.indexOf(current)
  return {
    index,
    previous: index > 0 ? steps[index - 1] : null,
    next: index >= 0 && index < steps.length - 1 ? steps[index + 1] : null,
  }
}

export type MultiStepFormOptions<T extends string> = {
  steps: readonly [T, ...T[]]
  value?: T
  onChange?: (step: T) => void
}

/** Controls step navigation locally or through a caller-owned URL state. */
export function useMultiStepForm<T extends string>({
  steps,
  value,
  onChange,
}: MultiStepFormOptions<T>) {
  const [navigation, setNavigation] = useState<{ step: T; direction: 1 | -1 }>(
    () => ({
      step: value ?? steps[0],
      direction: 1,
    })
  )
  const currentStep = value ?? navigation.step
  const { index, previous, next } = getStepNavigation(steps, currentStep)
  let direction = navigation.direction

  // A controlled step can also change through browser history.
  if (currentStep !== navigation.step) {
    direction = index > steps.indexOf(navigation.step) ? 1 : -1
    setNavigation({ step: currentStep, direction })
  }

  function goToStep(step: T) {
    const target = steps.indexOf(step)
    if (target < 0 || target === index) return
    if (value === undefined)
      setNavigation({ step, direction: target > index ? 1 : -1 })
    onChange?.(step)
  }

  return {
    currentStep,
    currentStepIndex: index,
    isFirstStep: index === 0,
    isLastStep: index === steps.length - 1,
    direction,
    next: () => {
      if (next) goToStep(next)
    },
    previous: () => {
      if (previous) goToStep(previous)
    },
    goToStep,
  }
}
