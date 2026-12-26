import digitalMarketingImage from "@/assets/images/services/digital-marketing.jpg"
import printImage from "@/assets/images/services/print-img.jpg"
import radioImage from "@/assets/images/services/radio-img.jpg"
import televisionImage from "@/assets/images/services/television-img.jpg"

export const marketingServices = {
  television: {
    title: "Television",
    description:
      "Reach a wider audience through compelling television advertising that puts your brand in the spotlight.",
    mediaType: "Television",
    heroImage: televisionImage,
  },
  radio: {
    title: "Radio",
    description:
      "Connect with your audience through engaging radio campaigns that inform, inspire, and keep your brand top of mind.",
    mediaType: "Radio",
    heroImage: radioImage,
  },
  print: {
    title: "Print",
    description:
      "Bring your brand to life with high-quality print advertising that gets your message noticed.",
    mediaType: "Print",
    heroImage: printImage,
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description:
      "Grow your brand online with strategic digital marketing campaigns that increase visibility, engagement, and reach.",
    mediaType: "Digital Marketing",
    heroImage: digitalMarketingImage,
  },
} as const

export const arconVettingService = {
  title: "ARCON Vetting",
  description:
    "Ensure your advertisements meet industry standards with professional ARCON vetting and approval support before publication.",
} as const

export type MarketingService = keyof typeof marketingServices

export function isMarketingService(value: string): value is MarketingService {
  return Object.hasOwn(marketingServices, value)
}
