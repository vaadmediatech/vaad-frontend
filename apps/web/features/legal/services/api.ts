import { cache } from "react"

import { client } from "@/sanity/lib/client"
import { faqsQuery, legalPageQuery } from "@/sanity/queries/content-queries"

export const getFaqs = cache(() =>
  client.fetch(
    faqsQuery,
    {},
    { next: { revalidate: 60, tags: ["sanity:faq"] } }
  )
)
export const getLegalPage = cache((slug: string) =>
  client.fetch(
    legalPageQuery,
    { slug },
    { next: { revalidate: 60, tags: ["sanity:legal"] } }
  )
)
