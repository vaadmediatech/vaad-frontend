import {
  createJSONStorage,
  persist,
  type StateStorage,
} from "zustand/middleware"
import { createStore } from "zustand/vanilla"

// Storage may be disabled or full. The form must remain usable in memory.
const storage: StateStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      return
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key)
    } catch {
      return
    }
  },
}

type DraftState<Values, Draft> = {
  draft: Draft | null
  save: (values: Values) => void
  clear: () => void
}

/** One store per form and owner. Rehydrate on the client before subscribing to edits. */
export function createFormDraftStore<Values, Draft>(
  storageKey: string,
  serialize: (values: Values) => Draft
) {
  return createStore<DraftState<Values, Draft>>()(
    persist(
      (set) => ({
        draft: null,
        save: (values) => set({ draft: serialize(values) }),
        clear: () => set({ draft: null }),
      }),
      {
        name: storageKey,
        version: 1,
        storage: createJSONStorage(() => storage),
        partialize: ({ draft }) => ({ draft }),
        skipHydration: true,
      }
    )
  )
}
