import { createFormDraftStore } from "@vaad/hooks/form-draft"

import {
  type CreateBoardValues,
  emptyBoardValues,
} from "../schemas/create-board"

type BoardDraft = Omit<CreateBoardValues, "availableDate"> & {
  availableDate?: string
}

export function createBoardDraftStore(storageKey: string) {
  return createFormDraftStore<CreateBoardValues, BoardDraft>(
    storageKey,
    (values) => ({
      ...values,
      availableDate: values.availableDate?.toISOString(),
    })
  )
}

export function restoreBoardDraft(draft: BoardDraft): CreateBoardValues {
  const date = draft.availableDate ? new Date(draft.availableDate) : undefined
  return {
    ...emptyBoardValues(),
    ...draft,
    availableDate: date && !Number.isNaN(date.getTime()) ? date : undefined,
  }
}
