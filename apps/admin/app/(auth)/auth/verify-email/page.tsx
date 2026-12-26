import { createPageMetadata } from "@vaad/seo"
import { buttonVariants } from "@vaad/ui/components/button"
import { Logo } from "@vaad/ui/components/logo"
import Link from "next/link"

export const metadata = createPageMetadata({
  title: "Verify Admin Invitation",
  description: "Complete setup for your VAAD Admin invitation.",
  noIndex: true,
})

export default function AdminVerificationPage() {
  return (
    <div className="w-full max-w-md text-center">
      <Logo className="mx-auto mb-10" />
      <h1 className="text-heading-3 font-semibold">
        Admin invitation setup is pending
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The invitation and password setup process is awaiting confirmation.
        Contact the administrator who invited you.
      </p>
      <Link
        href="/auth/login"
        className={buttonVariants({ variant: "link", className: "mt-6" })}
      >
        Back to login
      </Link>
    </div>
  )
}
