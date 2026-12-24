import { z } from "zod"

export const reviewBoardSchema = z
  .object({
    decision: z.enum(["APPROVE", "REQUEST_CHANGES", "CANCEL"]).nullable(),
    note: z.string().max(500, "Notes must be 500 characters or fewer."),
  })
  .superRefine((values, context) => {
    if (!values.decision)
      context.addIssue({
        code: "custom",
        path: ["decision"],
        message: "Select a review action.",
      })
    if (values.decision === "REQUEST_CHANGES" && !values.note.trim())
      context.addIssue({
        code: "custom",
        path: ["note"],
        message: "Add a note telling the partner what to change.",
      })
  })
  .transform(({ decision, note }) => ({
    decision: decision!,
    ...(note.trim() ? { note: note.trim() } : {}),
  }))

export type ReviewBoardFormValues = z.input<typeof reviewBoardSchema>
export type ReviewBoardInput = z.output<typeof reviewBoardSchema>
