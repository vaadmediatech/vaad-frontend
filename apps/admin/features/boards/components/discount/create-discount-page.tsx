"use client"

import { DashboardPageHeader } from "@vaad/ui/components/dashboard-page-header"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import { useRouter } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"

import { DiscountForm } from "./discount-form"

export function CreateDiscountPage() {
  const router = useRouter()
  const close = () => router.push(adminRoutes.boardDiscounts)
  return (
    <>
      <DashboardPageHeader
        title="New discount"
        backHref={adminRoutes.boardDiscounts}
      />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Add new discount" />
        <DashboardSectionContent>
          <DiscountForm onCreated={close} onCancel={close} />
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
