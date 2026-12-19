import { MediaPartnerDetails } from "@/features/media-partners/components/media-partner-details"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <MediaPartnerDetails code={id} />
}
