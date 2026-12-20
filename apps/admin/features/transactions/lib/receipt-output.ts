import { downloadBlob } from "@vaad/lib"

import { receiptSvg } from "./receipt-svg"
import type { TransactionReceiptData } from "./transaction-format"

function blobDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

async function receiptCanvas(data: TransactionReceiptData, logoUrl: string) {
  const response = await fetch(logoUrl)
  if (!response.ok) throw new Error("Could not load the receipt logo.")
  const logo = await blobDataUrl(await response.blob())
  const svg = receiptSvg(data, logo)
  const image = new Image()
  image.src = await blobDataUrl(
    new Blob([svg], { type: "image/svg+xml;charset=utf-8" })
  )
  await image.decode()
  const canvas = document.createElement("canvas")
  canvas.width = 1470
  canvas.height = 1668
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Could not prepare the receipt.")
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  return canvas
}

function canvasBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob
          ? resolve(blob)
          : reject(new Error("Could not render the receipt.")),
      type,
      0.95
    )
  )
}

/** Wraps a high resolution receipt image in a single page PDF. */
export function receiptPdf(jpeg: Uint8Array, width: number, height: number) {
  const encoder = new TextEncoder()
  const chunks: Uint8Array[] = []
  const offsets = [0]
  let length = 0
  function append(value: string | Uint8Array) {
    const bytes = typeof value === "string" ? encoder.encode(value) : value
    chunks.push(bytes)
    length += bytes.byteLength
  }
  function object(id: number, body: string) {
    offsets[id] = length
    append(`${id} 0 obj\n${body}\nendobj\n`)
  }
  append("%PDF-1.4\n")
  object(1, "<< /Type /Catalog /Pages 2 0 R >>")
  object(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
  object(
    3,
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Receipt 4 0 R >> >> /Contents 5 0 R >>"
  )
  offsets[4] = length
  append(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.byteLength} >>\nstream\n`
  )
  append(jpeg)
  append("\nendstream\nendobj\n")
  const imageHeight = (531 * height) / width
  const content = `q\n531 0 0 ${imageHeight.toFixed(2)} 32 ${(842 - 32 - imageHeight).toFixed(2)} cm\n/Receipt Do\nQ\n`
  object(
    5,
    `<< /Length ${encoder.encode(content).length} >>\nstream\n${content}endstream`
  )
  const xref = length
  append("xref\n0 6\n0000000000 65535 f \n")
  for (const offset of offsets.slice(1))
    append(`${String(offset).padStart(10, "0")} 00000 n \n`)
  append(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`)
  const bytes = new Uint8Array(length)
  let position = 0
  for (const chunk of chunks) {
    bytes.set(chunk, position)
    position += chunk.length
  }
  return new Blob([bytes], { type: "application/pdf" })
}

export async function downloadReceipt(
  data: TransactionReceiptData,
  logoUrl: string
) {
  const canvas = await receiptCanvas(data, logoUrl)
  const jpeg = await canvasBlob(canvas, "image/jpeg")
  const pdf = receiptPdf(
    new Uint8Array(await jpeg.arrayBuffer()),
    canvas.width,
    canvas.height
  )
  const filename = data.reference.replace(/[^a-zA-Z0-9_-]/g, "_")
  downloadBlob(pdf, `receipt-${filename}.pdf`)
}

/** Prints an isolated document so dashboard layout cannot affect pagination. */
export async function printReceipt(
  data: TransactionReceiptData,
  logoUrl: string
) {
  const canvas = await receiptCanvas(data, logoUrl)
  const frame = document.createElement("iframe")
  frame.title = "Print payment receipt"
  frame.style.cssText =
    "position:fixed;width:210mm;height:297mm;left:-10000px;top:0;border:0"
  document.body.appendChild(frame)
  const doc = frame.contentDocument
  const view = frame.contentWindow
  if (!doc || !view) {
    frame.remove()
    throw new Error("Could not open the print document.")
  }
  const style = doc.createElement("style")
  style.textContent =
    "@page { size: A4; margin: 12mm; } html, body { margin: 0; padding: 0; } img { display: block; width: 100%; height: auto; max-height: 265mm; object-fit: contain; }"
  doc.head.appendChild(style)
  const image = doc.createElement("img")
  image.alt = "Payment receipt"
  image.src = canvas.toDataURL("image/png")
  doc.body.appendChild(image)
  try {
    await image.decode()
    view.addEventListener("afterprint", () => frame.remove(), { once: true })
    view.focus()
    view.print()
    window.setTimeout(() => frame.remove(), 120000)
  } catch (error) {
    frame.remove()
    throw error
  }
}
