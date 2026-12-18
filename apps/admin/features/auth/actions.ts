"use server"

import { renewSession } from "@/auth"

export async function refreshSession() {
  return renewSession()
}
