import { getLegalPage } from "@/features/legal/services/api"
import { PortableContent } from "@/sanity/components/portable-content"
export const metadata = { robots: { index: false, follow: false } }
export default async function Page() {
  const page = await getLegalPage("media-partner-policy")
  if (!page?.body?.length)
    return <p>The media partner policy is currently unavailable.</p>
  return (
    <article className="pr-4">
      {page.effectiveDate && (
        <p className="mb-4 font-semibold">
          Effective Date: {page.effectiveDate}
        </p>
      )}
      <PortableContent value={page.body} variant="legal" />
    </article>
  )
}
