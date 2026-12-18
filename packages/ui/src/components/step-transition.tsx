"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

export type StepTransitionProps = {
  step: string
  direction: 1 | -1
  children: ReactNode
}

/** Animates a controlled step while respecting the user's motion preference. */
export function StepTransition({
  step,
  direction,
  children,
}: StepTransitionProps) {
  const reduced = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.div
        key={step}
        custom={direction}
        initial={reduced ? false : { opacity: 0, x: direction * 12 }}
        variants={{
          enter: (direction: number) =>
            reduced ? { opacity: 1 } : { opacity: 0, x: direction * 12 },
          visible: { opacity: 1, x: 0 },
          exit: (direction: number) =>
            reduced ? { opacity: 1 } : { opacity: 0, x: direction * -12 },
        }}
        animate="visible"
        exit="exit"
        transition={{ duration: reduced ? 0 : 0.16 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
