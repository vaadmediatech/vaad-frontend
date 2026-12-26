/** Downloads a browser blob using the supplied filename. */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

/** Fetches a remote file and downloads it with the supplied filename. */
export async function downloadFileFromUrl(
  url: string,
  filename: string,
  signal?: AbortSignal
) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error("Could not download the file.")
  downloadBlob(await response.blob(), filename)
}
