"use client"
import { BoardDetailsStep } from "@vaad/board-management/components/board-details-step"
import { BoardFormLoading } from "@vaad/board-management/components/board-form-loading"
import type { CreateBoardValues } from "@vaad/board-management/schemas/create-board"
import type { Board } from "@vaad/board-management/types"
import { FormField } from "@vaad/ui/components/form-field"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { SectionError } from "@vaad/ui/components/section-error"
import { Controller, useFormContext } from "react-hook-form"

import { locationSearchProvider } from "@/features/location/provider"

import { useBoardAssets } from "../hooks/queries/use-boards"

export type PartnerBoardFieldsProps = { codes: string[]; board?: Board }
export function PartnerBoardFields({ codes, board }: PartnerBoardFieldsProps) {
  const { control } = useFormContext<CreateBoardValues>()
  const assets = useBoardAssets()
  if (assets.isPending) return <BoardFormLoading />
  if (assets.isError)
    return <SectionError onRetry={() => void assets.refetch()} />
  return (
    <BoardDetailsStep
      options={assets.data}
      partners={codes.map((value) => ({ value, label: value }))}
      locationProvider={locationSearchProvider}
      currentPartnerId={board?.partnerId}
      currentAddress={board?.locationAddress}
      discountField={
        <Controller
          control={control}
          name="discountId"
          render={({ field }) => (
            <FormField
              label="Add discount"
              hint="Partner discount options are not available yet."
            >
              {(id) => (
                <SearchableSelect
                  id={id}
                  disabled
                  options={[]}
                  value={field.value ?? ""}
                  selectedOption={
                    board?.discountId
                      ? { value: board.discountId, label: "Current discount" }
                      : undefined
                  }
                  placeholder="Select discount"
                  onChange={field.onChange}
                />
              )}
            </FormField>
          )}
        />
      }
    />
  )
}
