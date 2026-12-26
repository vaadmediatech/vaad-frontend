"use client"

import { LoginForm } from "@vaad/auth/client"
import { AuthLayout } from "@vaad/auth/layout"
import { Dialog, DialogContent, DialogTitle } from "@vaad/ui/components/dialog"
import { useRouter } from "next/navigation"

import { images } from "@/constants/images"
import { webAuthConfig } from "@/lib/auth-config"

export function LoginModal() {
  const router = useRouter()
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) router.back()
      }}
    >
      <DialogContent
        size="large"
        variant="flush"
        className="min-h-0 sm:w-[88vw] sm:max-w-[1280px]"
      >
        <DialogTitle className="sr-only">Log in</DialogTitle>
        <AuthLayout image={images.auth} variant="dialog">
          <LoginForm
            compact
            redirectTo="/"
            forgotPasswordHref="/auth/forgot-password"
            signUpHref="/auth/sign-up"
            onGoogleSignIn={() => {}}
            verificationConfig={webAuthConfig}
          />
        </AuthLayout>
      </DialogContent>
    </Dialog>
  )
}
