import { Logo } from "@vaad/ui/components/logo"
import type { Route } from "next"
import Link from "next/link"

import { supportContact } from "@/constants/support-contact"
import type { MarketingService } from "@/features/marketing/data/services"
import { NewsletterForm } from "@/features/newsletter/components/newsletter-form"

type FooterItem = {
  label: string
  href?: Route | Route<`/services/${MarketingService}`>
}

const footerGroups: { title: string; items: FooterItem[] }[] = [
  {
    title: "Company",
    items: [
      { label: "About us", href: "/about" },
      { label: "FAQs", href: "/faqs" },
      { label: "Blog", href: "/blog" },
      { label: "How it works", href: "/#how-it-works" },
    ],
  },
  {
    title: "VAAD Products",
    items: [
      { label: "Outdoor advertising", href: "/#billboards" },
      { label: "Television", href: "/services/television" },
      { label: "Radio", href: "/services/radio" },
      { label: "Print", href: "/services/print" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
  },
  {
    title: "Legal Policies",
    items: [
      {
        label: "Advertisers Booking Policy",
        href: "/legal/advertisers-booking-policy",
      },
      { label: "Media Partner Policy", href: "/legal/media-partner-policy" },
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms & Conditions", href: "/legal/terms-and-conditions" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-background text-foreground">
      <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-12 md:py-14 lg:px-20 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="max-w-sm">
            <Logo href="/" className="h-7" />
            <p className="mt-5 text-sm text-muted-foreground">
              Be the first to receive all the recent updates, articles, and
              valuable materials.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
            <address className="mt-5 flex flex-col gap-1 text-sm text-muted-foreground not-italic">
              <a
                href={`mailto:${supportContact.email}`}
                className="hover:text-primary hover:underline"
              >
                {supportContact.email}
              </a>
              <a
                href={`tel:${supportContact.phone.dial}`}
                className="hover:text-primary hover:underline"
              >
                {supportContact.phone.display}
              </a>
            </address>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map(({ title, items }) => (
              <div key={title}>
                <h2 className="text-sm font-semibold text-muted-foreground uppercase">
                  {title}
                </h2>
                <ul className="mt-5 space-y-4 text-sm">
                  {items.map(({ label, href }) => (
                    <li key={label}>
                      {href ? (
                        <Link
                          href={href}
                          className="hover:text-primary hover:underline"
                        >
                          {label}
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="text-muted-foreground"
                        >
                          {label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground md:mt-14">
          © {new Date().getFullYear()} VAAD Media Limited. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
