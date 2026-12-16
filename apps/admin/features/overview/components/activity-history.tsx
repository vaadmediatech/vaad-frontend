"use client"

import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import {
  DataTableBody,
  DataTableFooter,
  DataTableToolbar,
  useDataTable,
} from "@vaad/ui/components/data-table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@vaad/ui/components/tabs"
import { parseAsStringLiteral, useQueryState } from "nuqs"

import { type Activity, activityColumns } from "../columns/activity-columns"

const categories = ["all", "bookings", "payment", "boards", "other"] as const
const labels = [
  "All activity",
  "Bookings & Order",
  "Payment",
  "Boards",
  "Other activities",
]
// Preview records for reviewing the activity table and its controls.
const activities: Activity[] = [
  {
    id: "1",
    category: "bookings",
    activity: "New booking order",
    description: "Acme Advertising – BK00198",
    date: "28 Feb 2026",
    status: "confirmed",
  },
  {
    id: "2",
    category: "payment",
    activity: "Payment received",
    description: "₦450,000 · TX04638",
    date: "28 Feb 2026",
    status: "paid",
  },
  {
    id: "3",
    category: "boards",
    activity: "New billboard added",
    description: "Unipole · Lagos, Nigeria",
    date: "28 Feb 2026",
    status: "available",
  },
  {
    id: "4",
    category: "bookings",
    activity: "Booking cancelled",
    description: "Bright Media – BK00195",
    date: "27 Feb 2026",
    status: "cancelled",
  },
  {
    id: "5",
    category: "other",
    activity: "Campaign deployment updated",
    description: "Nova Brands – CP00112",
    date: "27 Feb 2026",
    status: "dispatch",
  },
  {
    id: "6",
    category: "boards",
    activity: "Board status changed",
    description: "Digital Billboard · Lekki",
    date: "26 Feb 2026",
    status: "reserved",
  },
  {
    id: "7",
    category: "payment",
    activity: "Payment received",
    description: "₦320,000 · TX04621",
    date: "26 Feb 2026",
    status: "paid",
  },
  {
    id: "8",
    category: "bookings",
    activity: "Booking confirmed",
    description: "Orbit Media – BK00190",
    date: "25 Feb 2026",
    status: "confirmed",
  },
  {
    id: "9",
    category: "boards",
    activity: "New billboard added",
    description: "Static Billboard · Ikeja",
    date: "25 Feb 2026",
    status: "available",
  },
  {
    id: "10",
    category: "other",
    activity: "Campaign launched",
    description: "Glow Beauty – CP00108",
    date: "24 Feb 2026",
    status: "live",
  },
  {
    id: "11",
    category: "bookings",
    activity: "Booking requested",
    description: "Atlas Advertising – BK00186",
    date: "24 Feb 2026",
    status: "pending",
  },
  {
    id: "12",
    category: "payment",
    activity: "Payment received",
    description: "₦280,000 · TX04599",
    date: "23 Feb 2026",
    status: "paid",
  },
]
const filters = [
  {
    id: "status",
    label: "All status",
    options: [
      { label: "Confirmed", value: "confirmed" },
      { label: "Paid", value: "paid" },
      { label: "Available", value: "available" },
      { label: "Cancelled", value: "cancelled" },
    ],
  },
]

export function ActivityHistory() {
  const [category, setCategory] = useQueryState(
    "activity",
    parseAsStringLiteral(categories).withDefault("all")
  )
  const state = useDataTable({
    columns: activityColumns,
    data:
      category === "all"
        ? activities
        : activities.filter((activity) => activity.category === category),
    search: { placeholder: "Search" },
    filters,
    pageKey: "activityPage",
    pageSizeKey: "activityLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Activity History" />
      <DashboardSectionContent>
        <Tabs
          value={category}
          onValueChange={(value) => {
            void setCategory(value as typeof category)
            state.pagination.setPagination({
              page: 1,
              pageSize: state.pagination.pageSize,
            })
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <TabsList variant="line" className="max-w-full overflow-x-auto">
              {categories.map((value, index) => (
                <TabsTrigger key={value} value={value}>
                  {labels[index]}
                </TabsTrigger>
              ))}
            </TabsList>
            <DataTableToolbar {...state} />
          </div>
          <TabsContent value={category} className="mt-5">
            <DataTableBody
              table={state.table}
              emptyState={{
                title: "No activity yet",
                description:
                  "Your recent bookings, payments, billboard updates and campaign activities will appear here.",
              }}
            />
            {state.total > 0 && (
              <div className="mt-4">
                <DataTableFooter {...state} />
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
