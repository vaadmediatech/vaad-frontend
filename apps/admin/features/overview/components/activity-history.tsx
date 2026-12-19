"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  DataTableToolbar,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@vaad/ui/components/tabs"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { activityColumns } from "../columns/activity-columns"
import {
  activityCategories,
  activityCategoryLabels,
} from "../constants/activities"
import { useOverviewActivities } from "../hooks/queries/use-overview-activities"
import { getActivityDateParams } from "../utils/activity-date"
import { ActivityFilters } from "./activity-filters"

const activityParsers = {
  activity: parseAsStringLiteral(activityCategories).withDefault("all"),
  activityPage: parseAsInteger.withDefault(1),
  activityLimit: parseAsInteger.withDefault(10),
  activitySearch: parseAsString.withDefault(""),
  activityType: parseAsString.withDefault(""),
  activityStatus: parseAsString.withDefault(""),
  activityFrom: parseAsString.withDefault(""),
  activityTo: parseAsString.withDefault(""),
}

export function ActivityHistory() {
  const [values, setValues] = useQueryStates(activityParsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.activitySearch)
  const query = useOverviewActivities({
    page: Math.max(1, values.activityPage),
    limit: values.activityLimit > 0 ? values.activityLimit : 10,
    category: values.activity === "all" ? undefined : values.activity,
    search: search || undefined,
    type: values.activityType || undefined,
    status: values.activityStatus || undefined,
    ...getActivityDateParams(values.activityFrom, values.activityTo),
  })
  const state = useDataTable({
    columns: activityColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { placeholder: "Search", key: "activitySearch" },
    pageKey: "activityPage",
    pageSizeKey: "activityLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Activity History" />
      <DashboardSectionContent>
        <Tabs
          value={values.activity}
          onValueChange={(value) =>
            void setValues({
              activity: value as typeof values.activity,
              activityPage: 1,
            })
          }
        >
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
            <div className="max-w-full min-w-0 overflow-x-auto pb-1">
              <TabsList variant="line">
                {activityCategories.map((value, index) => (
                  <TabsTrigger key={value} value={value}>
                    {activityCategoryLabels[index]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:flex sm:w-auto sm:flex-wrap">
              <DataTableToolbar {...state} />
              <ActivityFilters
                values={{
                  type: values.activityType,
                  status: values.activityStatus,
                  from: values.activityFrom,
                  to: values.activityTo,
                }}
                onChange={(next) =>
                  void setValues({
                    activityType: next.type,
                    activityStatus: next.status,
                    activityFrom: next.from,
                    activityTo: next.to,
                    activityPage: 1,
                  })
                }
              />
            </div>
          </div>
          <TabsContent
            value={values.activity}
            className="mt-5"
            aria-busy={query.isFetching}
          >
            {query.isPending ? (
              <TableSkeleton
                columns={[
                  "Activity",
                  "Description",
                  "Date",
                  "Status",
                  "Action",
                ]}
              />
            ) : query.isError ? (
              <SectionError onRetry={() => void query.refetch()} />
            ) : (
              <>
                <DataTableBody
                  table={state.table}
                  emptyState={{
                    title:
                      query.data.count > 0
                        ? "No activity on this page"
                        : "No activity found",
                    description:
                      "Bookings, payments, board updates and other activity will appear here. Try adjusting your filters.",
                    actions:
                      query.data.count > 0 ? (
                        <Button
                          variant="outline"
                          onClick={() => void setValues({ activityPage: 1 })}
                        >
                          Go to first page
                        </Button>
                      ) : undefined,
                  }}
                />
                {(query.data?.foundItems?.length ?? 0) > 0 &&
                  state.total > 0 && (
                    <div className="mt-4">
                      <DataTableFooter {...state} />
                    </div>
                  )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
