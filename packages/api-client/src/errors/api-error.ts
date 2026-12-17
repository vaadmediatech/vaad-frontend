export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number | undefined,
    public readonly code: string | undefined,
    public readonly messages: readonly string[] = [message]
  ) {
    super(message)
    this.name = "ApiError"
  }
}
