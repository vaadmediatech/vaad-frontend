import type { Metadata } from "next"

import { AboutPage } from "@/features/about/components/about-page"

export const metadata: Metadata = { title: "About VAAD+" }

export default function Page() {
  return <AboutPage />
}
