import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

type ReminderState = {
  dismissed: boolean
  snoozedUntil: number | null
}

type UpcomingCampaignReminderStore = {
  reminders: Record<string, ReminderState>
  hasHydrated: boolean
  dismiss: (userId: string, bookingId: string) => void
  snoozeUntil: (userId: string, bookingId: string, timestamp: number) => void
  setHasHydrated: (value: boolean) => void
}

function reminderKey(userId: string, bookingId: string) {
  return `${encodeURIComponent(userId)}:${encodeURIComponent(bookingId)}`
}

export const useUpcomingCampaignReminderStore =
  create<UpcomingCampaignReminderStore>()(
    persist(
      (set) => ({
        reminders: {},
        hasHydrated: false,
        dismiss: (userId, bookingId) =>
          set((state) => ({
            reminders: {
              ...state.reminders,
              [reminderKey(userId, bookingId)]: {
                dismissed: true,
                snoozedUntil: null,
              },
            },
          })),
        snoozeUntil: (userId, bookingId, timestamp) =>
          set((state) => ({
            reminders: {
              ...state.reminders,
              [reminderKey(userId, bookingId)]: {
                dismissed: false,
                snoozedUntil: timestamp,
              },
            },
          })),
        setHasHydrated: (value) => set({ hasHydrated: value }),
      }),
      {
        name: "vaad-web-upcoming-campaign-reminders",
        storage: createJSONStorage(() => ({
          getItem: (name) => {
            try {
              return localStorage.getItem(name)
            } catch {
              return null
            }
          },
          setItem: (name, value) => {
            try {
              localStorage.setItem(name, value)
            } catch {
              // The reminder still works for the current session without storage.
            }
          },
          removeItem: (name) => {
            try {
              localStorage.removeItem(name)
            } catch {
              // Storage may be disabled or unavailable in this browser.
            }
          },
        })),
        partialize: (state) => ({ reminders: state.reminders }),
        onRehydrateStorage: (state) => () => state.setHasHydrated(true),
      }
    )
  )

export function getUpcomingCampaignReminderKey(
  userId: string,
  bookingId: string
) {
  return reminderKey(userId, bookingId)
}
