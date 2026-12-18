"use client"

import { useDebouncer } from "@tanstack/react-pacer"
import { useEffect, useState } from "react"
import type { UseFormReturn } from "react-hook-form"

import type { CreateBoardValues } from "../schemas/create-board"
import { createBoardDraftStore, restoreBoardDraft } from "../store/board-draft"

export function useBoardDraft(
  userId: string,
  form: UseFormReturn<CreateBoardValues>
) {
  const [store] = useState(() => createBoardDraftStore(userId))
  const [ready, setReady] = useState(false)
  const { reset, subscribe, getValues } = form
  const debouncer = useDebouncer(
    (values: CreateBoardValues) => store.getState().save(values),
    {
      wait: 500,
      onUnmount: (instance) => instance.flush(),
    }
  )

  useEffect(() => {
    let active = true
    async function hydrate() {
      await store.persist.rehydrate()
      if (!active) return
      const draft = store.getState().draft
      if (draft) reset(restoreBoardDraft(draft))
      setReady(true)
    }
    void hydrate()
    return () => {
      active = false
    }
  }, [store, reset])

  useEffect(() => {
    if (!ready) return
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: ({ name, values }) => {
        if (name === "photos") {
          debouncer.cancel()
          store.getState().save(values)
        } else {
          debouncer.maybeExecute(values)
        }
      },
    })
    const flush = () => {
      debouncer.cancel()
      store.getState().save(getValues())
    }
    window.addEventListener("pagehide", flush)
    return () => {
      unsubscribe()
      window.removeEventListener("pagehide", flush)
    }
  }, [ready, subscribe, getValues, debouncer, store])

  return {
    ready,
    save: () => {
      debouncer.cancel()
      store.getState().save(getValues())
    },
    clear: () => {
      debouncer.cancel()
      store.getState().clear()
    },
  }
}
