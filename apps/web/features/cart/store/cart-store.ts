import { create } from "zustand"
import { persist } from "zustand/middleware"

import type { CartItem } from "../types"

type CartStore = {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (boardId: string) => void
  updateItem: (
    boardId: string,
    changes: Partial<Pick<CartItem, "months" | "startDate">>
  ) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [
            ...state.items.filter((entry) => entry.boardId !== item.boardId),
            item,
          ],
        })),
      updateItem: (boardId, changes) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.boardId === boardId ? { ...item, ...changes } : item
          ),
        })),
      removeItem: (boardId) =>
        set((state) => ({
          items: state.items.filter((item) => item.boardId !== boardId),
        })),
    }),
    { name: "vaad-web-cart" }
  )
)
