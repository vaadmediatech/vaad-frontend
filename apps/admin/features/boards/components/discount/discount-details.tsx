"use client"

import { isNotFoundError } from "@vaad/api-client"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  useDataTable,
} from "@vaad/ui/components/data-table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Loading } from "@vaad/ui/components/loading"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import {
  CheckCircleIcon,
  CopyIcon,
  PencilIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { parseAsInteger, useQueryStates } from "nuqs"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"
import { discountBoardColumns } from "@/features/boards/columns/discount-board-columns"
import {
  useChangeDiscountStatus,
  useDeleteDiscount,
  useDuplicateDiscount,
} from "@/features/boards/hooks/mutations/use-discount-management"
import {
  useDiscount,
  useDiscountBoards,
} from "@/features/boards/hooks/queries/use-discounts"
import type { Discount } from "@/features/boards/types"

import { DiscountForm } from "./discount-form"
import { DiscountInformation } from "./discount-information"

function DiscountManage({ discount }: { discount: Discount }) {
  const router = useRouter()
  const [edit, setEdit] = useState(false)
  const [remove, setRemove] = useState(false)
  const [duplicate, setDuplicate] = useState(false)
  const [changeStatus, setChangeStatus] = useState(false)
  const statusMutation = useChangeDiscountStatus()
  const activating = discount.status === "INACTIVE"
  const deleteMutation = useDeleteDiscount()
  const duplicateMutation = useDuplicateDiscount()
  return (
    <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
      <ManageCollapsible
        label="Manage discount"
        actions={[
          {
            id: "edit",
            label: "Edit discount",
            icon: <PencilIcon />,
            onSelect: () => setEdit(true),
          },
          {
            id: "duplicate",
            label: "Duplicate discount",
            icon: <CopyIcon />,
            onSelect: () => setDuplicate(true),
          },
          ...(discount.status === "ACTIVE" || activating
            ? [
                {
                  id: "status",
                  label: activating ? "Activate" : "Deactivate",
                  icon: activating ? <CheckCircleIcon /> : <XIcon />,
                  onSelect: () => setChangeStatus(true),
                },
              ]
            : []),
          {
            id: "delete",
            label: "Delete discount",
            icon: <Trash2Icon />,
            onSelect: () => setRemove(true),
          },
        ]}
      />
      <Dialog open={edit} onOpenChange={setEdit}>
        {edit && (
          <DialogContent variant="form" className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>Edit discount</DialogTitle>
              <DialogDescription className="sr-only">
                Update discount information.
              </DialogDescription>
            </DialogHeader>
            <DiscountForm
              discount={discount}
              onCancel={() => setEdit(false)}
              onCreated={() => setEdit(false)}
            />
          </DialogContent>
        )}
      </Dialog>
      <ConfirmDialog
        open={remove}
        onOpenChange={setRemove}
        title="Delete discount"
        icon={<Trash2Icon />}
        description={`Are you sure you want to delete “${discount.name}”? This will permanently remove this discount and unlink it from any board.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          await deleteMutation.mutateAsync(discount._id)
          router.replace(adminRoutes.boardDiscounts)
        }}
      />
      <ConfirmDialog
        open={changeStatus}
        onOpenChange={setChangeStatus}
        title={activating ? "Activate discount" : "Deactivate discount"}
        icon={activating ? <CheckCircleIcon /> : <XIcon />}
        description={`Are you sure you want to ${activating ? "activate" : "deactivate"} “${discount.name}”?`}
        confirmLabel={activating ? "Activate" : "Deactivate"}
        destructive={!activating}
        onConfirm={async () => {
          await statusMutation.mutateAsync({
            id: discount._id,
            status: activating ? "ACTIVE" : "INACTIVE",
          })
        }}
      />
      <ConfirmDialog
        open={duplicate}
        onOpenChange={setDuplicate}
        title="Duplicate discount"
        icon={<CopyIcon />}
        description={`Create a copy of ${discount.name}?`}
        destructive={false}
        confirmLabel="Duplicate"
        onConfirm={async () => {
          const copy = await duplicateMutation.mutateAsync(discount._id)
          router.push(adminRoutes.discountDetails(copy._id))
        }}
      />
    </aside>
  )
}

const boardParsers = {
  coveredPage: parseAsInteger.withDefault(1),
  coveredLimit: parseAsInteger.withDefault(10),
}

function CoveredBoards({ id }: { id: string }) {
  const [values] = useQueryStates(boardParsers)
  const query = useDiscountBoards(id, {
    page: Math.max(1, values.coveredPage),
    limit: values.coveredLimit > 0 ? values.coveredLimit : 10,
  })
  const table = useDataTable({
    columns: discountBoardColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    pageKey: "coveredPage",
    pageSizeKey: "coveredLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Billboard",
              "Location",
              "Type",
              "Last updated",
              "Action",
            ]}
          />
        ) : query.isError ? (
          <SectionError
            isNotFound={isNotFoundError(query.error)}
            entityName="Discount"
            backHref={adminRoutes.boardDiscounts}
            backLabel="Back to discounts"
            onRetry={() => void query.refetch()}
          />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{
                title: "No covered boards",
                description:
                  "Boards covered by this discount will appear here.",
              }}
            />
            {query.data.foundItems.length > 0 && (
              <div className="mt-4">
                <DataTableFooter {...table} />
              </div>
            )}
          </>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}

export function DiscountDetailsPage({ id }: { id: string }) {
  const query = useDiscount(id)
  return (
    <>
      <DashboardPageHeader
        title="Discount details"
        backHref={adminRoutes.boardDiscounts}
      />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading discount details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Discount"
          backHref={adminRoutes.boardDiscounts}
          backLabel="Back to discounts"
          onRetry={() => void query.refetch()}
        />
      ) : (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(11rem,0.8fr)_minmax(0,3.2fr)]">
          <DiscountManage discount={query.data} />
          <div className="flex min-w-0 flex-col gap-4">
            <DiscountInformation discount={query.data} />
            <CoveredBoards id={id} />
          </div>
        </div>
      )}
    </>
  )
}
