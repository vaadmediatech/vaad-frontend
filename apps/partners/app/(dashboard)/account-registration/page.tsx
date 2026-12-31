import { env } from "@/env"
import { Registration } from "@/features/registration/components/registration"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string | string[] }>
}) {
  const preview = env.NODE_ENV === "development" && (await searchParams).preview
  return (
    <Registration
      preview={preview === "registration" || preview === "dashboard"}
      variant="dashboard"
    />
  )
}
