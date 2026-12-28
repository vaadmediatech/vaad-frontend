import { BackToTopButton } from "@/components/back-to-top-button"
import { SiteFooter } from "@/components/site-footer/site-footer"
import { SiteHeader } from "@/components/site-header/site-header"

export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader appearance="transparent" />
      {children}
      <SiteFooter />
      <BackToTopButton />
    </>
  )
}
