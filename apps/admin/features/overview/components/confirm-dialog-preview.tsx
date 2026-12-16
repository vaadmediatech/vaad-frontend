"use client"

import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import { Trash2Icon, UserRoundXIcon } from "lucide-react"
import { useState } from "react"

export function ConfirmDialogPreview() {
  const [dialog, setDialog] = useState<"delete" | "deactivate" | null>(null)
  const [result, setResult] = useState("")

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Confirmation dialogs" />
      <DashboardSectionContent>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setDialog("delete")}>
              Delete board
            </Button>
            <Button variant="outline" onClick={() => setDialog("deactivate")}>
              Deactivate account
            </Button>
          </div>
          {result && (
            <p className="text-sm text-muted-foreground" role="status">
              {result}
            </p>
          )}
          <ConfirmDialog
            open={dialog === "delete"}
            onOpenChange={(open) => !open && setDialog(null)}
            title="Delete Board"
            description="Are you sure you want to delete this board? This will permanently remove the board and its uploaded assets."
            icon={<Trash2Icon />}
            confirmLabel="Delete"
            onConfirm={() =>
              setResult("Delete confirmation preview completed.")
            }
          />
          <ConfirmDialog
            open={dialog === "deactivate"}
            onOpenChange={(open) => !open && setDialog(null)}
            title="Deactivate account?"
            description="This account will no longer be able to sign in. Activity history will be retained."
            icon={<UserRoundXIcon />}
            confirmLabel="Deactivate account"
            reason={{
              label: "Reason for deactivation",
              customPlaceholder:
                "Explain why this account should be deactivated",
              options: [
                {
                  value: "Team member left organization",
                  label: "Team member left organization",
                },
                {
                  value: "Role or access change",
                  label: "Role or access change",
                },
                { value: "Security concern", label: "Security concern" },
              ],
            }}
            onConfirm={({ reason }) =>
              setResult(`Deactivation preview completed. Reason: ${reason}`)
            }
          />
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
