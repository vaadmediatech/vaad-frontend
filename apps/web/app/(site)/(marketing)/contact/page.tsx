import { createPageMetadata } from "@vaad/seo"
import { Clock4, Mail, MapPin, Phone } from "lucide-react"

import { ContentHero } from "@/components/content-hero"
import { OfficeLocationMap } from "@/components/office-location-map"

export const metadata = createPageMetadata({
  title: "Contact VAAD+",
  description:
    "Get in touch with VAAD+ for help with outdoor advertising, media services, and partnerships.",
  path: "/contact",
})

export default function Page() {
  return (
    <>
      <ContentHero
        title="Contact Us"
        description="We are one message away. Tell us what you’re working on, and we will help you bring it to life."
      />
      <main className="mx-auto max-w-[1600px] px-6 pt-10 md:px-12 md:py-20 lg:px-20">
        <section className="rounded-lg border bg-surface-600/20 px-6 py-7 md:px-8 md:py-8">
          <h2 className="text-xl font-semibold">Let’s Connect</h2>
          <div className="mt-3 h-0.5 w-8 bg-primary" />
          <p className="mt-4 text-sm text-muted-foreground">
            We’d Love to hear from you. Reach out to us using any of the details
            below
          </p>
          <h3 className="mt-6 text-sm font-medium">Office Address</h3>
          <div className="mt-5 grid gap-x-12 gap-y-5 sm:grid-cols-2">
            <div className="space-y-4">
              <ContactDetail icon={MapPin} title="Office Address" filled>
                <p>1b, Awayewaserere Street,</p>
                <p>Off Lateef Jakande Road, Agidingbi, Ikeja, Lagos.</p>
              </ContactDetail>
              <ContactDetail icon={Phone} title="Phone Number" filled>
                <a className="block" href="tel:+2349017944928">
                  (+234) 901 794 4928
                </a>
                <a className="block" href="tel:+2348085597663">
                  (+234) 808 559 7663
                </a>
              </ContactDetail>
            </div>
            <div className="space-y-4">
              <ContactDetail icon={Mail} title="Email Address">
                <a href="mailto:briefs@vaad.com.ng">briefs@vaad.com.ng</a>
              </ContactDetail>
              <ContactDetail icon={Clock4} title="Business Hours" filled>
                <p>Mon – Fri: 9:00 AM – 5:00 PM</p>
                <p>Sat – Sun: Closed</p>
              </ContactDetail>
            </div>
          </div>
        </section>
        <div className="mt-8 md:mt-10">
          <OfficeLocationMap />
        </div>
      </main>
    </>
  )
}

function ContactDetail({
  icon: Icon,
  title,
  children,
  filled = false,
}: {
  icon: typeof MapPin
  title: string
  children: React.ReactNode
  filled?: boolean
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/5 text-primary">
        <Icon
          aria-hidden="true"
          className="size-4"
          fill={filled ? "currentColor" : "none"}
          stroke={filled ? "var(--background)" : "currentColor"}
          strokeWidth={filled ? 1.8 : 2}
        />
      </span>
      <div className="space-y-1 text-sm">
        <h4 className="font-medium">{title}</h4>
        <div className="text-muted-foreground [&_a:hover]:text-primary [&_a:hover]:underline">
          {children}
        </div>
      </div>
    </div>
  )
}
