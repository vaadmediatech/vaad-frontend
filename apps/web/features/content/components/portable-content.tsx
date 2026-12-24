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
      className={
        variant === "article"
          ? "prose prose-neutral prose-p:my-3 prose-p:leading-relaxed prose-headings:my-5 prose-headings:font-semibold prose-headings:leading-snug prose-h2:text-lg prose-h3:text-lg prose-h4:text-lg prose-li:my-0.5 max-w-none text-foreground [--tw-prose-body:var(--foreground)] [--tw-prose-bold:var(--foreground)] [--tw-prose-bullets:var(--muted-foreground)] [--tw-prose-counters:var(--muted-foreground)] [--tw-prose-headings:var(--foreground)] [--tw-prose-links:var(--primary)] [--tw-prose-quotes:var(--foreground)] [&>:first-child]:mt-0 [&>:last-child]:mb-0"
          : variant === "legal"
            ? "prose prose-neutral prose-sm prose-headings:mt-5 prose-headings:mb-2 prose-headings:font-semibold prose-p:my-2 prose-p:leading-relaxed prose-ul:my-2 prose-li:my-0.5 max-w-none text-foreground [--tw-prose-body:var(--foreground)] [--tw-prose-headings:var(--foreground)] [--tw-prose-links:var(--primary)]"
            : "prose prose-neutral prose-sm max-w-none text-foreground [--tw-prose-body:var(--foreground)] [--tw-prose-headings:var(--foreground)] [--tw-prose-links:var(--primary)]"
      }
    >
      <PortableText value={value} components={components} />
    </div>
  )
}
