"use client"

import type { Route } from "next"
import { parseAsString, useQueryState } from "nuqs"

import {
  getAuthDestination,
  withAuthDestination,
} from "../lib/auth-destination"

export function useAuthDestination(fallback: Route = "/") {
  const [next] = useQueryState("next", parseAsString)
  const destination = getAuthDestination(next, fallback)
  return {
    destination,
    authHref: (path: Route) =>
      withAuthDestination(path, next ? destination : null),
  }
}
