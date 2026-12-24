import { defineQuery } from "next-sanity"

export const faqsQuery = defineQuery(`
  *[_type == "faq" && !(_id in path("drafts.**"))] | order(order asc, _createdAt asc) {
    _id, question, answer
  }
`)

export const legalPageQuery = defineQuery(`
  *[_type == "legalPage" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id, title, body, effectiveDate, _updatedAt
  }
`)
