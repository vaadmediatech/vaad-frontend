"use client"

import { Button } from "@vaad/ui/components/button"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { PartnerIdFormDialog } from "./partner-id-form-dialog"
import { PartnerIdsTable } from "./partner-ids-table"

export function PartnerIdsPage() {
  const [createOpen, setCreateOpen] = useState(false)
  return (
    <>
      <DashboardPageHeader
        title="Partner IDs"
        actions={
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <PlusIcon />
            Create Media Partner ID
          </Button>
        }
      />
      <PartnerIdsTable onCreate={() => setCreateOpen(true)} />
      <PartnerIdFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
      />
    </>
  )
}
