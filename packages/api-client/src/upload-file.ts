import type { AxiosInstance } from "axios"

/** Creates an uploader using the supplied client's authentication and error handling. */
export function createFileUploader(client: AxiosInstance) {
  return async (
    file: File,
    signal: AbortSignal,
    onProgress: (percent: number) => void
  ): Promise<{ url: string; previewUrl?: string }> => {
    const data = new FormData()
    data.append("files", file)
    const response = await client.post<{
      fileUrls: string[]
      previewUrls: string[]
    }>("/files/uploads/many", data, {
      signal,
      onUploadProgress: (event) => {
        if (event.total)
          onProgress(Math.round((event.loaded * 100) / event.total))
      },
    })
    const url = response.data.fileUrls?.[0]
    if (!url) throw new Error("The upload response did not contain a file URL.")
    return { url, previewUrl: response.data.previewUrls?.[0] }
  }
}
