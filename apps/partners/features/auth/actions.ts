"use server"

import { renewSession } from "@/auth"

/** Refresh the partner session through Auth.js so rotated cookies are persisted. */
export async function refreshSession() {
  return renewSession()
}
