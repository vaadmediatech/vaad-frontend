export type MarketplaceSectionConfig = {
  title: string
  mediaType: string
  productType?: string
}

export const outdoorAdvertisingSections: MarketplaceSectionConfig[] = [
  { title: "LED Billboards", mediaType: "LED Billboard" },
  { title: "Static Billboards", mediaType: "Static Billboard" },
  { title: "Lamppost Advertising", mediaType: "Lamppost Advertising" },
  { title: "Airport Advertising", mediaType: "Airport Advertising" },
  { title: "Retail Store Advertising", mediaType: "Retail Store Advertising" },
]

export const transitAdvertisingSections: MarketplaceSectionConfig[] = [
  {
    title: "BRT",
    mediaType: "Transit Advertising",
    productType: "BRT",
  },
  {
    title: "Minibus Branding",
    mediaType: "Transit Advertising",
    productType: "Mini Bus branding",
  },
  {
    title: "Tricycle Branding",
    mediaType: "Transit Advertising",
    productType: "Tricycle branding",
  },
  { title: "Bus Shelter", mediaType: "Bus Shelter" },
]
