import type { TransactionReceiptData } from "./transaction-format"

function escapeXml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character]!
  )
}

function fittedText(value: string, width: number) {
  const text = escapeXml(value)
  const fit =
    Array.from(value).length > Math.floor(width / 8)
      ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"`
      : ""
  return `<text x="462" y="0" text-anchor="end"${fit}>${text}</text>`
}

export function receiptSvg(data: TransactionReceiptData, logo: string) {
  const rows: [string, string][] = [
    ["Transaction ID", data.reference],
    ["Payment method", data.method],
    ["Payment date", data.date],
  ]
  if (data.paymentReference)
    rows.splice(1, 0, ["Payment reference", data.paymentReference])
  return `<svg xmlns="http://www.w3.org/2000/svg" width="490" height="556" viewBox="0 0 490 556" role="img" aria-label="${escapeXml(`Payment receipt. ${data.reference}. ${data.amount}. ${data.paymentReference}. ${data.method}. ${data.date}. ${data.status}.`)}">
    <rect width="490" height="556" fill="#f7f7f9"/>
    <image href="${escapeXml(logo)}" x="-65" y="255" width="600" height="180" opacity=".045" transform="rotate(-49 245 345)"/>
    <image href="${escapeXml(logo)}" x="185" y="27" width="120" height="36"/>
    <g font-family="Arial, sans-serif" fill="#171717">
      <g text-anchor="middle" font-size="16">
        <text x="245" y="86" font-weight="600">VAAD Media Ltd</text>
        <text x="245" y="112">OFFICIAL PAYMENT RECEIPT</text>
        <text x="245" y="165" fill="#626262" font-size="15">Amount paid</text>
        <text x="245" y="199" font-size="25" font-weight="700">${escapeXml(data.amount)}</text>
        <text x="245" y="226" fill="#00885f" font-size="15">✓ Payment successful</text>
      </g>
      <text x="26" y="280" font-size="16" font-weight="700">Transaction Information</text>
      ${rows
        .map(
          (
            [label, value],
            index
          ) => `<g transform="translate(0 ${325 + index * 43})" font-size="14">
        <text x="26" y="0" fill="#626262">${label}</text>
        <g font-weight="600">${fittedText(value, 235)}</g>
      </g>`
        )
        .join("")}
      <text x="26" y="497" font-size="14" fill="#626262">Payment status</text>
      <rect x="380" y="477" width="84" height="27" rx="14" fill="#e0f3eb"/>
      <text x="422" y="495" font-size="14" text-anchor="middle" fill="#00885f">${escapeXml(data.status)}</text>
    </g>
  </svg>`
}
