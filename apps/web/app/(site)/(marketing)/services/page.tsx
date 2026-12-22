import { Button } from "@vaad/ui/components/button"
import Link from "next/link"

import { MarketingPage } from "@/features/marketing/components/marketing-page"
import { marketingServices } from "@/features/marketing/data/services"

export default function Page() {
  return (
    <MarketingPage
      title="Services"
      description="Explore our advertising services."
    >
      <div className="flex flex-wrap gap-3">
        {Object.entries(marketingServices).map(([slug, service]) => (
          <Button
            key={slug}
            nativeButton={false}
            variant="outline"
            render={<Link href={`/services/${slug}`} />}
          >
            {service.title}
          </Button>
        ))}
      </div>
    </MarketingPage>
  )
}
