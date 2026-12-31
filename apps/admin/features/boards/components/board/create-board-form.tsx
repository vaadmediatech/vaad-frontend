"use client"
import { useSession } from "@vaad/auth/client"
import { BoardFormLoading } from "@vaad/board-management/components/board-form-loading"
import { CreateBoardForm as BoardForm } from "@vaad/board-management/components/create-board-form"
import { toCreateBoardPayload } from "@vaad/board-management/schemas/create-board"

import { adminRoutes } from "@/constants/navigation"
import { useFetchPartnerDetails } from "@/features/media-partners/hooks/queries/use-partner-details"
import { usePartnerOptions } from "@/features/media-partners/hooks/queries/use-partner-options"

import { useCreateBoard } from "../../hooks/mutations/use-create-board"
import { useBoardAssets } from "../../hooks/queries/use-board-options"
import { BoardDetailsStep } from "./board-details-step"
export function CreateBoardForm() {
  const { data: session } = useSession()
  const assets = useBoardAssets()
  const partners = usePartnerOptions()
  const fetchPartner = useFetchPartnerDetails()
  const mutation = useCreateBoard()
  if (!session?.user.id) return <BoardFormLoading />
  return (
    <BoardForm
      key={session.user.id}
      draftKey={`admin:board-draft:${session.user.id}`}
      boardsHref={adminRoutes.boards}
      detailsUnavailable={
        assets.isPending ||
        partners.isPending ||
        assets.isError ||
        partners.isError
      }
      resolvePartner={async (id) => {
        const partner = await fetchPartner(id)
        if (partner.partnerId) return { partnerId: partner.partnerId }
        return {
          error:
            partner.status === "AWAITING_EMAIL_VERIFICATION"
              ? "This partner has not verified their email yet. Select a verified partner."
              : partner.verificationStatus === "NOT_SUBMITTED"
                ? "This partner has not submitted verification yet. Select a verified partner."
                : "This partner is not approved for board creation. Select another partner.",
        }
      }}
      onCreate={async (values) => {
        await mutation.mutateAsync(toCreateBoardPayload(values))
      }}
    >
      <BoardDetailsStep />
    </BoardForm>
  )
}
