import { defineQuery } from "next-sanity"

export const postsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] | order(publishedAt desc, _id asc) {
    _id, title, slug, mainImage, publishedAt,
    "author": author->{name, image},
    "categories": (categories[]->)[defined(title) && defined(slug.current)]{title, slug},
    "text": array::join(string::split(pt::text(body), " ")[0...35], " "),
    "wordCount": count(string::split(pt::text(body), " "))
  }
`)

export const featuredPostsQuery = defineQuery(`
  (*[_type == "blogSettings" && _id == "blogSettings"][0].featuredPosts[]->)[defined(_id) && !(_id in path("drafts.**"))]{
    _id, title, slug, mainImage, publishedAt,
    "author": author->{name, image},
    "categories": (categories[]->)[defined(title) && defined(slug.current)]{title, slug},
    "text": array::join(string::split(pt::text(body), " ")[0...35], " "),
    "wordCount": count(string::split(pt::text(body), " "))
  }
`)

export const postBySlugQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id, title, slug, mainImage, publishedAt, body,
    "author": author->{name, image},
    "categories": (categories[]->)[defined(title) && defined(slug.current)]{title, slug},
    "text": array::join(string::split(pt::text(body), " ")[0...35], " "),
    "wordCount": count(string::split(pt::text(body), " "))
  }
`)

export const postSlugsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) &&
    !(_id in path("versions.**"))]{"slug": slug.current}
`)

export const relatedPostsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current) && slug.current != $slug &&
    !(_id in path("drafts.**")) && !(_id in path("versions.**"))]
    | order(publishedAt desc, _id asc)[0...4] {
    _id, title, slug, mainImage, publishedAt,
    "author": author->{name, image},
    "categories": (categories[]->)[defined(title) && defined(slug.current)]{title, slug},
    "text": array::join(string::split(pt::text(body), " ")[0...35], " "),
    "wordCount": count(string::split(pt::text(body), " "))
  }
`)
