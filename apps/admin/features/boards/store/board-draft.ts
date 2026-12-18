import { createJSONStorage, persist } from "zustand/middleware"
import { createStore } from "zustand/vanilla"

import {
  type CreateBoardValues,
  emptyBoardValues,
} from "../schemas/create-board"

type BoardDraft = Omit<CreateBoardValues, "availableDate"> & {
  availableDate?: string
}

type BoardDraftStore = {
  draft: BoardDraft | null
  save: (values: CreateBoardValues) => void
  clear: () => void
}

export function createBoardDraftStore(userId: string) {
  return createStore<BoardDraftStore>()(
    persist(
      (set) => ({
        draft: null,
        save: (values) =>
          set({
            draft: {
              ...values,
              availableDate: values.availableDate?.toISOString(),
            },
          }),
        clear: () => set({ draft: null }),
      }),
      {
        name: `admin:board-draft:${userId}`,
        version: 1,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ draft: state.draft }),
        skipHydration: true,
      }
    )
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
