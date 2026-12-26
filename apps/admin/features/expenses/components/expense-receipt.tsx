"use client"

import { useFileDownload } from "@vaad/hooks"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { toast } from "@vaad/ui/components/notify"
import { DownloadIcon, FileTextIcon } from "lucide-react"

import type { ExpenseReceiptDetails } from "../types"

export function ExpenseReceipt({
  receipt,
}: {
  receipt: ExpenseReceiptDetails | null
}) {
  const { download: downloadFile, isDownloading } = useFileDownload()

  async function handleDownload() {
    if (!receipt) return
    try {
      await downloadFile(receipt.url, receipt.name)
    } catch {
      toast.error("Could not download the receipt. Please try again.")
    }
  }

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="Receipt"
        action={
          receipt ? (
            <LoadingButton
              size="sm"
              pending={isDownloading}
              onClick={() => void handleDownload()}
            >
              <DownloadIcon /> Download receipt
            </LoadingButton>
          ) : undefined
        }
      />
      <DashboardSectionContent>
        {receipt ? (
          <div className="flex min-w-0 items-center gap-3 rounded-md border border-(--color-divider) p-3">
            <FileTextIcon className="size-5 shrink-0 text-primary" />
            <span className="truncate text-sm">{receipt.name}</span>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No receipt attached.</p>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
