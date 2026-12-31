"use client"
import { BoardFormLoading } from "@vaad/board-management/components/board-form-loading"
import { CreateBoardForm } from "@vaad/board-management/components/create-board-form"
import { toCreateBoardPayload } from "@vaad/board-management/schemas/create-board"
import { Button } from "@vaad/ui/components/button"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { SectionError } from "@vaad/ui/components/section-error"
import Link from "next/link"

import { partnerRoutes } from "@/constants/navigation"
import { useRegistration } from "@/features/registration/hooks/queries/use-registration"

import { useCreateBoard } from "../hooks/mutations/use-board-mutations"
import { useBoardAssets } from "../hooks/queries/use-boards"
import { PartnerBoardFields } from "./partner-board-fields"

export function CreateBoard() {
  const registration = useRegistration()
  const assets = useBoardAssets()
  const mutation = useCreateBoard()
  if (registration.isPending) return <BoardFormLoading />
  if (!registration.data)
    return <SectionError onRetry={() => void registration.refetch()} />
  const { partnerId, partnerCodes = [], verificationStatus } = registration.data
  if (verificationStatus !== "APPROVED")
    return (
      <DashboardPageHeader
        title="Business Verification Required"
        backHref={partnerRoutes.boards}
        description="Your business must be verified before you can add boards."
        actions={
          <Button
            nativeButton={false}
            render={<Link href={partnerRoutes.registration} />}
          >
            View registration
          </Button>
        }
      />
    )
  return (
    <CreateBoardForm
      key={partnerId}
      draftKey={`partners:board-draft:${partnerId}`}
      boardsHref={partnerRoutes.boards}
      detailsUnavailable={assets.isPending || assets.isError}
      submissionBlocked={!partnerCodes.length}
      resolvePartner={async (id) =>
        partnerCodes.includes(id)
          ? { partnerId: id }
          : { error: "Select one of your Partner IDs." }
      }
      onCreate={async (values) => {
        await mutation.mutateAsync(toCreateBoardPayload(values))
      }}
    >
      {!partnerCodes.length && (
        <p role="status" className="text-sm text-muted-foreground">
          Your assigned Partner ID is unavailable. You can save a draft, but
          you’ll need a Partner ID to submit this board.
        </p>
      )}
      <PartnerBoardFields codes={partnerCodes} />
    </CreateBoardForm>
  )
}
