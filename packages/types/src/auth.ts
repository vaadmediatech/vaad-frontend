/** Successful session response shared by login, verification and refresh. */
export type BackendSessionResponse = {
  status: "SUCCESS"
  data: {
    profile: {
      _id: string
      email: string
      fullName?: string | null
    }
    tokens: {
      accessToken: string
      refreshToken: string
    }
  }
}
