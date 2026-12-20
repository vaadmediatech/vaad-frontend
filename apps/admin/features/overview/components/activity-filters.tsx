import { Button } from "@vaad/ui/components/button"
import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import { Label } from "@vaad/ui/components/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@vaad/ui/components/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { ListFilterIcon } from "lucide-react"
import { useId } from "react"

import { activityStatuses, activityTypes } from "../constants/activities"

export type ActivityFilterValues = {
  type: string
  status: string
  from: string
  to: string
}
export type ActivityFiltersProps = {
  values: ActivityFilterValues
  onChange: (values: ActivityFilterValues) => void
}

export function ActivityFilters({ values, onChange }: ActivityFiltersProps) {
  const id = useId()
  const active = [values.type, values.status, values.from || values.to].filter(
    Boolean
  ).length
  function update(key: keyof ActivityFilterValues, value: string) {
    onChange({ ...values, [key]: value })
  }
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <ListFilterIcon aria-hidden="true" />
        Filter{active > 0 && <span className="text-xs">({active})</span>}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)]">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-type`}>Activity type</Label>
          <Select
            value={values.type || "all"}
            onValueChange={(value) =>
              update("type", value === "all" ? "" : (value ?? ""))
            }
          >
            <SelectTrigger id={`${id}-type`} className="w-full">
              <SelectValue>
                {values.type
                  ? values.type.replaceAll("_", " ").toLowerCase()
                  : "All types"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              {activityTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type.replaceAll("_", " ").toLowerCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-status`}>Status</Label>
          <Select
            value={values.status || "all"}
            onValueChange={(value) =>
              update("status", value === "all" ? "" : (value ?? ""))
            }
          >
            <SelectTrigger id={`${id}-status`} className="w-full">
              <SelectValue>
                {activityStatuses.find(
                  (status) => status.value === values.status
                )?.label ?? "All statuses"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {activityStatuses.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-date`}>Activity date range</Label>
          <DateRangeFilter
            id={`${id}-date`}
            customOnly
            className="w-full justify-start"
            value={{
              range: values.from || values.to ? "custom" : "all",
              from: values.from,
              to: values.to,
            }}
            onChange={(date) =>
              onChange({ ...values, from: date.from, to: date.to })
            }
          />
        </div>
        {active > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange({ type: "", status: "", from: "", to: "" })}
          >
            Clear filters
          </Button>
        )}
      </PopoverContent>
    </Popover>
  )
}
