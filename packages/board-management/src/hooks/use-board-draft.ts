"use client"

import { useDebouncer } from "@tanstack/react-pacer"
import { useEffect, useRef, useState } from "react"
import type { UseFormReturn } from "react-hook-form"

import {
  type CreateBoardValues,
  emptyBoardValues,
} from "../schemas/create-board"
import { createBoardDraftStore, restoreBoardDraft } from "../store/board-draft"

function isEmptyBoardDraft(values: CreateBoardValues) {
  const defaults = emptyBoardValues()
  const keys = new Set([
    ...Object.keys(defaults),
    ...Object.keys(values),
  ] as (keyof CreateBoardValues)[])
  return [...keys].every(
    (key) => JSON.stringify(values[key]) === JSON.stringify(defaults[key])
  )
}

export function useBoardDraft(
  storageKey: string,
  form: UseFormReturn<CreateBoardValues>
) {
  const [store] = useState(() => createBoardDraftStore(storageKey))
  const [ready, setReady] = useState(false)
  const [hasDraft, setHasDraft] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const pending = useRef(false)
  const resetting = useRef(false)
  const { reset, subscribe, getValues } = form
  const debouncer = useDebouncer(
    (values: CreateBoardValues) => {
      store.getState().save(values)
      pending.current = false
      setIsSyncing(false)
      setHasDraft(true)
    },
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
      if (draft) {
        const restored = restoreBoardDraft(draft)
        if (isEmptyBoardDraft(restored)) {
          store.getState().clear()
        } else {
          reset(restored)
          setHasDraft(true)
        }
      }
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
        if (resetting.current) return
        if (isEmptyBoardDraft(values)) {
          debouncer.cancel()
          pending.current = false
          if (store.getState().draft) store.getState().clear()
          setIsSyncing(false)
          setHasDraft(false)
          return
        }
        pending.current = true
        setIsSyncing(true)
        if (name === "photos") {
          debouncer.cancel()
          store.getState().save(values)
          pending.current = false
          setIsSyncing(false)
          setHasDraft(true)
        } else {
          debouncer.maybeExecute(values)
        }
      },
    })
    const flush = () => {
      debouncer.cancel()
      if (pending.current) {
        store.getState().save(getValues())
        pending.current = false
      }
    }
    window.addEventListener("pagehide", flush)
    return () => {
      unsubscribe()
      window.removeEventListener("pagehide", flush)
    }
  }, [ready, subscribe, getValues, debouncer, store])

  return {
    ready,
    hasDraft,
    isSyncing,
    save: () => {
      debouncer.cancel()
      const values = getValues()
      if (isEmptyBoardDraft(values)) return
      store.getState().save(values)
      pending.current = false
      setIsSyncing(false)
      setHasDraft(true)
    },
    clear: () => {
      debouncer.cancel()
      pending.current = false
      store.getState().clear()
      setIsSyncing(false)
      setHasDraft(false)
    },
    discard: () => {
      debouncer.cancel()
      pending.current = false
      resetting.current = true
      try {
        reset(emptyBoardValues())
      } finally {
        resetting.current = false
      }
      store.getState().clear()
      setIsSyncing(false)
      setHasDraft(false)
    },
  }
}
