export function redirectToPayment(link: string) {
  const url = new URL(link)
  if (url.protocol !== "https:" || url.hostname !== "checkout.paystack.com")
    throw new Error("Invalid payment link.")
  window.location.assign(url.toString())
}
