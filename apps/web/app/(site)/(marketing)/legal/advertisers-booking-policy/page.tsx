import type { Metadata } from "next"

import { LegalPolicyPage } from "@/features/legal/components/legal-policy-page"
import { legalPolicies } from "@/features/legal/data/policies"

export const metadata: Metadata = { title: "Advertisers Booking Policy" }

export default function Page() {
  return <LegalPolicyPage policy={legalPolicies.advertiser} />
}
