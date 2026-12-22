export const marketingServices = {
  television: {
    title: "Television",
    description: "Explore television advertising with VAAD+.",
  },
  radio: {
    title: "Radio",
    description: "Explore radio advertising with VAAD+.",
  },
  print: {
    title: "Print",
    description: "Explore print advertising with VAAD+.",
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description: "Explore digital marketing with VAAD+.",
  },
} as const

export type MarketingService = keyof typeof marketingServices

export function isMarketingService(value: string): value is MarketingService {
  return Object.hasOwn(marketingServices, value)
}
