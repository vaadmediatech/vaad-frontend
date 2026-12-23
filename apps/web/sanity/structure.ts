import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("post").title("Posts"),
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("author").title("Authors"),
      S.listItem()
        .title("Blog settings")
        .child(
          S.document().schemaType("blogSettings").documentId("blogSettings")
        ),
      S.divider(),
      S.documentTypeListItem("faq").title("FAQs"),
      S.documentTypeListItem("legalPage").title("Legal pages"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          ![
            "post",
            "category",
            "author",
            "faq",
            "legalPage",
            "blogSettings",
          ].includes(item.getId()!)
      ),
    ])
