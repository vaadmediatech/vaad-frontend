"use client"

import { Button } from "@vaad/ui/components/button"
import {
  BriefcaseBusiness,
  Link2,
  MessageCircle,
  Share2,
  Users,
} from "lucide-react"

import {
  copyToClipboard,
  generateSocialUrl,
  getShareableUrl,
  openShareWindow,
} from "@/utils/social.utils"

const channels = [
  {
    name: "LinkedIn",
    icon: BriefcaseBusiness,
    template: "https://www.linkedin.com/sharing/share-offsite/?url={{url}}",
  },
  {
    name: "Facebook",
    icon: Users,
    template: "https://www.facebook.com/sharer/sharer.php?u={{url}}",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    template: "https://wa.me/?text={{title}}%20{{url}}",
  },
]

export function BlogShare({ slug, title }: { slug: string; title: string }) {
  const getUrl = () => getShareableUrl(`/blog/${encodeURIComponent(slug)}`)

  return (
    <section aria-label="Share this article" className="mt-8 border-t pt-5">
      <div className="mb-3 flex items-center gap-2">
        <Share2 className="size-4 text-primary" aria-hidden="true" />
        <h2 className="font-semibold">Share this article</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {channels.map(({ name, icon: Icon, template }) => (
          <Button
            key={name}
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              openShareWindow(generateSocialUrl(template, getUrl(), title))
            }
          >
            <Icon aria-hidden="true" />
            {name}
          </Button>
        ))}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => void copyToClipboard(getUrl())}
        >
          <Link2 aria-hidden="true" />
          Copy link
        </Button>
      </div>
    </section>
  )
}
