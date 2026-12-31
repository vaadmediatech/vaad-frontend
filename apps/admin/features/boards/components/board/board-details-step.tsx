"use client"
import { BoardDetailsStep as Fields } from "@vaad/board-management/components/board-details-step"
import { BoardFormLoading } from "@vaad/board-management/components/board-form-loading"
import type { CreateBoardValues } from "@vaad/board-management/schemas/create-board"
import type { Board } from "@vaad/board-management/types"
import { SectionError } from "@vaad/ui/components/section-error"
import { Controller, useFormContext } from "react-hook-form"

import { locationSearchProvider } from "@/features/location/provider"
import { usePartnerOptions } from "@/features/media-partners/hooks/queries/use-partner-options"

import { useBoardAssets } from "../../hooks/queries/use-board-options"
import { DiscountPicker } from "../discount/discount-picker"
export function BoardDetailsStep({ board }: { board?: Board }) {
  const { control } = useFormContext<CreateBoardValues>()
  const assets = useBoardAssets()
  const partners = usePartnerOptions()
  if (assets.isPending || partners.isPending) return <BoardFormLoading />
  if (assets.isError || partners.isError)
    return (
      <SectionError
        onRetry={() => {
          if (assets.isError) void assets.refetch()
          if (partners.isError) void partners.refetch()
        }}
      />
    )
  return (
    <Fields
      options={assets.data}
      partners={partners.data.map((p) => ({
        value: p._id,
        label: p.businessName || p.fullName || p.email,
      }))}
      locationProvider={locationSearchProvider}
      currentPartnerId={board?.partnerId}
      currentAddress={board?.locationAddress}
      discountField={
        <Controller
          control={control}
          name="discountId"
          render={({ field }) => (
            <DiscountPicker
              value={field.value}
              onChange={(id) => field.onChange(id === "none" ? "" : id)}
            />
          )}
        />
      }
    />
  )
}
