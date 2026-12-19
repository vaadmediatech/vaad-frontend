"use client"

import { FormField } from "@vaad/ui/components/form-field"
import {
  GroupedSelect,
  GroupedSelectError,
  GroupedSelectGroup,
  GroupedSelectList,
  GroupedSelectOption,
  GroupedSelectSearch,
} from "@vaad/ui/components/grouped-select"
import { Loading } from "@vaad/ui/components/loading"
import { useState } from "react"
import { useFormContext, useWatch } from "react-hook-form"

import { useBoardAssets } from "@/features/boards/hooks/queries/use-board-options"
import type { CreateDiscountValues } from "@/features/boards/schemas/create-discount"

export function DiscountBoardSelector() {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<CreateDiscountValues>()
  const [all, targets] = useWatch({
    control,
    name: ["appliesToAllBoards", "targets"],
  })
  const assets = useBoardAssets()
  const [search, setSearch] = useState("")
  const [expanded, setExpanded] = useState<string | null>(null)
  const groups = Object.entries(assets.data?.mediaAndProductsTypes ?? {})
    .map(([type, products]) => ({
      type,
      products: products.filter((product) =>
        `${type} ${product}`.toLowerCase().includes(search.trim().toLowerCase())
      ),
    }))
    .filter(({ products }) => products.length)

  function toggleTarget(
    mediaType: string,
    productType: string,
    checked: boolean
  ) {
    setValue(
      "targets",
      checked
        ? [...targets, { mediaType, productType }]
        : targets.filter(
            (target) =>
              target.mediaType !== mediaType ||
              target.productType !== productType
          ),
      { shouldDirty: true, shouldValidate: true }
    )
  }

  return (
    <FormField label="Select boards" error={errors.targets?.message}>
      {(id) => (
        <GroupedSelect
          id={id}
          valueLabel={
            all
              ? "All boards"
              : targets.length
                ? `${targets.length} board types selected`
                : "Select boards"
          }
        >
          <GroupedSelectSearch
            placeholder="Search boards"
            value={search}
            onValueChange={setSearch}
          />
          <GroupedSelectList>
            <GroupedSelectOption
              label="All boards"
              checked={all}
              onCheckedChange={(checked) => {
                setValue("appliesToAllBoards", checked, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
                if (checked)
                  setValue("targets", [], {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
              }}
            />
            {assets.isPending ? (
              <Loading label="Loading board types…" />
            ) : assets.isError ? (
              <GroupedSelectError onRetry={() => void assets.refetch()}>
                Unable to load boards.
              </GroupedSelectError>
            ) : groups.length === 0 ? (
              <p className="p-2 text-muted-foreground">No board types found.</p>
            ) : (
              groups.map(({ type, products }) => (
                <GroupedSelectGroup
                  key={type}
                  label={type}
                  open={expanded === type || !!search}
                  onOpenChange={(open) => setExpanded(open ? type : null)}
                >
                  {products.map((product) => (
                    <GroupedSelectOption
                      key={product}
                      label={product}
                      disabled={all}
                      checked={targets.some(
                        (target) =>
                          target.mediaType === type &&
                          target.productType === product
                      )}
                      onCheckedChange={(checked) =>
                        toggleTarget(type, product, checked)
                      }
                    />
                  ))}
                </GroupedSelectGroup>
              ))
            )}
          </GroupedSelectList>
        </GroupedSelect>
      )}
    </FormField>
  )
}
