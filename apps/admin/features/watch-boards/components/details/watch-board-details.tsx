"use client"

import { isNotFoundError } from "@vaad/api-client"
import { formatDate } from "@vaad/lib"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { Loading } from "@vaad/ui/components/loading"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { SectionError } from "@vaad/ui/components/section-error"
import { ClipboardIcon, FlameIcon, MailIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import {
  useDeleteWatchCustomer,
  useNudgeWatchCustomer,
} from "../../hooks/mutations/use-manage-watch-board"
import { useWatchBoardDetails } from "../../hooks/queries/use-watch-boards"
import { WatchBoardViewDialog } from "./watch-board-view-dialog"
import { WatchedBoardsTable } from "./watched-boards-table"

export function WatchBoardDetailsPage({ id }: { id: string }) {
  const query = useWatchBoardDetails(id)
  const [action, setAction] = useState<"nudge" | "board" | "delete" | null>(
    null
  )
  const nudge = useNudgeWatchCustomer(id)
  const remove = useDeleteWatchCustomer(id)
  const detail = query.data
  return (
    <>
      <DashboardPageHeader
        title="Details"
        backHref={adminRoutes.watchBillboard}
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          label="Loading watch details…"
          className="min-h-120"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Watch board record"
          backHref={adminRoutes.watchBillboard}
          backLabel="Back to watch boards"
          onRetry={() => void query.refetch()}
        />
      ) : (
        detail && (
          <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
            <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
              <ManageCollapsible
                label="Manage"
                actions={[
                  {
                    id: "nudge",
                    label: "Nudge customer",
                    icon: <MailIcon />,
                    disabled: !detail.canNudge,
                    onSelect: () => setAction("nudge"),
                  },
                  {
                    id: "board",
                    label: "View board",
                    icon: <ClipboardIcon />,
                    disabled: detail.watchInfo.totalBoardsWatching === 0,
                    onSelect: () => setAction("board"),
                  },
                  {
                    id: "delete",
                    label: "Delete",
                    icon: <Trash2Icon />,
                    onSelect: () => setAction("delete"),
                  },
                ]}
              />
            </aside>
            <div className="flex min-w-0 flex-col gap-4">
              {detail.intent && (
                <div className="rounded-lg border border-(--color-divider) bg-primary/10 p-4">
                  <h2 className="flex items-center gap-2 font-semibold">
                    <FlameIcon className="size-4 text-warning" />
                    {detail.intent.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {detail.intent.message}
                  </p>
                </div>
              )}
              <DashboardSection variant="outlined">
                <DashboardSectionHeader title="Customer details" />
                <DashboardSectionContent>
                  <DescriptionList>
                    {[
                      ["Customer name", detail.customer.name || "—"],
                      ["User ID", detail.customer.customerId],
                      ["Email address", detail.customer.email],
                      ["Phone number", detail.customer.phoneNumber || "—"],
                    ].map(([label, value]) => (
                      <DescriptionListItem key={label}>
                        <DescriptionListTerm>{label}</DescriptionListTerm>
                        <DescriptionListValue>{value}</DescriptionListValue>
                      </DescriptionListItem>
                    ))}
                  </DescriptionList>
                </DashboardSectionContent>
              </DashboardSection>
              <DashboardSection variant="outlined">
                <DashboardSectionHeader title="Watch information" />
                <DashboardSectionContent>
                  <DescriptionList className="grid-cols-1 sm:grid-cols-1">
                    {[
                      [
                        "Total boards watching",
                        detail.watchInfo.totalBoardsWatching,
                      ],
                      [
                        "First watched",
                        formatDate(detail.watchInfo.firstWatched),
                      ],
                      [
                        "Last activity",
                        formatDate(detail.watchInfo.lastActivity),
                      ],
                    ].map(([label, value]) => (
                      <DescriptionListItem
                        key={label}
                        className="grid-cols-[minmax(8rem,10rem)_minmax(0,1fr)]"
                      >
                        <DescriptionListTerm>{label}</DescriptionListTerm>
                        <DescriptionListValue>{value}</DescriptionListValue>
                      </DescriptionListItem>
                    ))}
                  </DescriptionList>
                </DashboardSectionContent>
              </DashboardSection>
              <WatchedBoardsTable id={id} />
            </div>
            <WatchBoardViewDialog
              customerId={id}
              open={action === "board"}
              onOpenChange={(open) => !open && setAction(null)}
            />
            <ConfirmDialog
              open={action === "delete"}
              onOpenChange={(open) => !open && setAction(null)}
              title="Delete from watch list"
              icon={<Trash2Icon />}
              description="Remove this customer from the watch list? All their watches will end and availability emails will stop for these boards."
              confirmLabel="Yes, delete"
              onConfirm={async () => {
                await remove.mutateAsync()
              }}
            />
            <ConfirmDialog
              open={action === "nudge"}
              onOpenChange={(open) => !open && setAction(null)}
              title="Nudge customer?"
              icon={<MailIcon />}
              description="Send this customer a reminder about their watched boards? You can nudge them once every 24 hours."
              confirmLabel="Send reminder"
              destructive={false}
              onConfirm={async () => {
                await nudge.mutateAsync()
              }}
            />
          </div>
        )
      )}
    </>
  )
}
