export type LegalPolicy = {
  title: string
  introduction: string
  sections: { heading: string; body: string }[]
}

export function LegalPolicyPage({ policy }: { policy: LegalPolicy }) {
  return (
    <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-16 md:px-12 md:py-24">
      <header>
        <p className="text-sm font-medium text-muted-foreground">
          Legal policies
        </p>
        <h1 className="mt-2 text-3xl font-semibold md:text-4xl">
          {policy.title}
        </h1>
        <p className="mt-4 text-muted-foreground">{policy.introduction}</p>
      </header>
      <p className="mt-6 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
        Draft for review. These terms are pending approval.
      </p>
      <div className="mt-10 space-y-8">
        {policy.sections.map(({ heading, body }) => (
          <section key={heading}>
            <h2 className="text-xl font-semibold">{heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
