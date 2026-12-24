import { PortableText, type PortableTextComponents } from "@portabletext/react"
import Image from "next/image"

import type { BlockContent } from "@/sanity/sanity-types"
import { getImageUrl } from "@/utils/sanity.utils"

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      return (
        <Image
          src={getImageUrl(value, { width: 1200 })}
          alt={value.alt || ""}
          width={1200}
          height={800}
          className="h-auto w-full rounded-lg"
        />
      )
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : ""
      if (!/^(https?:\/\/|mailto:|tel:|\/[^/]|#)/i.test(href))
        return <>{children}</>
      return <a href={href}>{children}</a>
    },
  },
}

export function PortableContent({
  value,
  variant = "article",
}: {
  value: BlockContent | null | undefined
  variant?: "article" | "legal" | "answer"
}) {
  if (!value?.length) return null
  return (
    <div
      data-portable-content
      data-variant={variant}
      className={
        variant === "article"
          ? "prose prose-neutral max-w-none"
          : variant === "legal"
            ? "prose prose-neutral prose-sm prose-headings:mt-5 prose-headings:mb-2 prose-headings:font-semibold prose-p:my-2 prose-p:leading-relaxed prose-ul:my-2 prose-li:my-0.5 max-w-none"
            : "prose prose-neutral prose-sm max-w-none"
      }
    >
      <PortableText value={value} components={components} />
    </div>
  )
}
