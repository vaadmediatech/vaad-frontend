import { create } from "zustand"
import { persist } from "zustand/middleware"

import type { CheckoutForm } from "../schemas/checkout"

export const emptyCheckoutDraft: CheckoutForm = {
  brandName: "",
  location: "",
  industry: "",
  campaignObjective: "",
  additionalInfo: "",
  documents: [],
  acceptTermsAndConditions: false,
}

type DraftStore = {
  drafts: Record<string, CheckoutForm>
  pendingOrders: Record<string, string>
  setPendingOrder: (userId: string, orderId: string) => void
  dismissPendingOrder: (userId: string) => void
  save: (userId: string, draft: CheckoutForm) => void
  clear: (userId: string) => void
}

export const useCheckoutDraft = create<DraftStore>()(
  persist(
    (set) => ({
      drafts: {},
      pendingOrders: {},
      setPendingOrder: (userId, orderId) =>
        set((state) => ({
          pendingOrders: { ...state.pendingOrders, [userId]: orderId },
        })),
      dismissPendingOrder: (userId) =>
        set((state) => {
          const pendingOrders = { ...state.pendingOrders }
          delete pendingOrders[userId]
          return { pendingOrders }
        }),
      save: (userId, draft) =>
        set((state) => ({
          drafts: { ...state.drafts, [userId]: draft },
        })),
      clear: (userId) =>
        set((state) => {
          const drafts = { ...state.drafts }
          delete drafts[userId]
          const pendingOrders = { ...state.pendingOrders }
          delete pendingOrders[userId]
          return { drafts, pendingOrders }
        }),
    }),
    { name: "vaad-checkout-drafts", version: 1 }
  )
)
