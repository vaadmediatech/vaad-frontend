import { type SchemaTypeDefinition } from "sanity"

import { authorType } from "./author-type"
import { blockContentType } from "./block-content-type"
import { categoryType } from "./category-type"
import { blogSettingsType, faqType, legalPageType } from "./content-types"
import { postType } from "./post-type"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    categoryType,
    postType,
    authorType,
    faqType,
    legalPageType,
    blogSettingsType,
  ],
}
