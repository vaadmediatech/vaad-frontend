import { SectionReveal } from "./section-reveal"

const benefits = [
  { value: "100k+", label: "Verified Billboards" },
  { value: "VETTED", label: "& verified media partners" },
  { value: "ZERO", label: "Subscription fee" },
  { value: "ZERO", label: "Management fee" },
]

export function TrafficSection() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-[1600px] p-12 px-6 pb-8 md:px-12 md:py-10 lg:px-20 lg:py-16 xl:py-20"
    >
      <SectionReveal>
        <h2 className="text-2xl font-medium md:text-3xl">
          We turn traffic into attention.
        </h2>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          From static billboards to digital billboards, we give your business
          the visibility it deserves, everywhere your customers go.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:gap-4 lg:grid-cols-4 lg:gap-6">
          {benefits.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-primary/50 p-3 sm:p-5 md:p-6"
            >
              <p className="text-2xl font-semibold md:text-3xl">{value}</p>
              <p className="mt-2 text-sm sm:text-lg md:text-xl">{label}</p>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  )
}
