"use client"

import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@vaad/ui/components/dropdown-menu"
import {
  EllipsisIcon,
  ExternalLinkIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  UnlinkIcon,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import { useUnassignPartnerId } from "../../hooks/mutations/use-partner-id-actions"
import type { PartnerId } from "../../types"
import { AssignPartnerIdDialog } from "./assign-partner-id-dialog"
import { DeletePartnerIdDialog } from "./delete-partner-id-dialog"
import { PartnerIdFormDialog } from "./partner-id-form-dialog"

export function PartnerIdRowActions({ partnerId }: { partnerId: PartnerId }) {
  const [editOpen, setEditOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [unassignOpen, setUnassignOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const mutation = useUnassignPartnerId(partnerId._id)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Actions for ${partnerId.code}`}
            />
          }
        >
          <EllipsisIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          {partnerId.status === "UNASSIGNED" ? (
            <DropdownMenuItem onClick={() => setAssignOpen(true)}>
              <PlusIcon />
              Assign to partner
            </DropdownMenuItem>
          ) : (
            <>
              <DropdownMenuItem onClick={() => setUnassignOpen(true)}>
                <UnlinkIcon />
                Unassign ID
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEditOpen(true)}>
                <PencilIcon />
                Edit ID
              </DropdownMenuItem>
              {partnerId.partner && (
                <DropdownMenuItem
                  render={
                    <Link
                      href={adminRoutes.mediaPartnerDetails(
                        partnerId.partner._id
                      )}
                    />
                  }
                >
                  <ExternalLinkIcon />
                  View partner details
                </DropdownMenuItem>
              )}
            </>
          )}
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2Icon />
            Delete ID
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <PartnerIdFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        mode="edit"
        partnerId={partnerId}
      />
      <AssignPartnerIdDialog
        partnerId={partnerId}
        open={assignOpen}
        onOpenChange={setAssignOpen}
      />
      <ConfirmDialog
        open={unassignOpen}
        onOpenChange={setUnassignOpen}
        title="Unassign Media Partner ID?"
        description={
          <>
            <span className="block">
              Unassign <strong>{partnerId.code}</strong> from{" "}
              <strong>
                {partnerId.partner?.businessName ?? "this media partner"}
              </strong>
              ?
            </span>
            <span className="mt-3 block text-xs text-muted-foreground">
              The ID and its associated billboards will remain. Only the media
              partner assignment will be removed.
            </span>
          </>
        }
        icon={<UnlinkIcon />}
        confirmLabel="Unassign ID"
        destructive={false}
        onConfirm={async () => {
          await mutation.mutateAsync()
        }}
      />
      <DeletePartnerIdDialog
        partnerId={partnerId}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      />
    </>
  )
}
