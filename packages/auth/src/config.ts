import type { AppId } from "@vaad/types"

export type AuthAppConfig = {
  appId: AppId
  loginPath: string
  afterSignInPath: string
  allowSignUp: boolean
}
