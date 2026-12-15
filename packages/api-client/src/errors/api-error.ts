export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number | undefined,
    public readonly code: string | undefined
  ) {
    super(message)
    this.name = "ApiError"
  }
}
