"use client"

import { isNotFoundError } from "@vaad/api-client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  PencilIcon,
  Trash2Icon,
  UserRoundCheckIcon,
  UserRoundXIcon,
} from "lucide-react"
import { useState } from "react"

import { adminRoutes } from "@/constants/navigation"

import { useCustomerDetails } from "../../hooks/queries/use-customers"
import { CustomerHistory } from "./customer-history"
import { CustomerInformation, CustomerProfile } from "./customer-information"
import { DeactivateCustomerDialog } from "./deactivate-customer-dialog"
import { DeleteCustomerDialog } from "./delete-customer-dialog"
import { EditCustomerDialog } from "./edit-customer-dialog"
import { ReactivateCustomerDialog } from "./reactivate-customer-dialog"

export function CustomerDetailsPage({ id }: { id: string }) {
  const query = useCustomerDetails(id)
  const [action, setAction] = useState<
    "edit" | "deactivate" | "reactivate" | "delete" | null
  >(null)
  return (
    <>
      <DashboardPageHeader title="Details" backHref={adminRoutes.customers} />
      {query.isPending ? (
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading customer details…"
        />
      ) : query.isError ? (
        <SectionError
          isNotFound={isNotFoundError(query.error)}
          entityName="Customer"
          backHref={adminRoutes.customers}
          backLabel="Back to customers"
          onRetry={() => void query.refetch()}
        />
      ) : (
        <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
          <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
            <CustomerProfile customer={query.data} />
            <div className="mt-4">
              <ManageCollapsible
                actions={[
                  {
                    id: "edit",
                    label: "Edit details",
                    icon: <PencilIcon />,
                    onSelect: () => setAction("edit"),
                  },
                  query.data.status === "DEACTIVATED"
                    ? {
                        id: "reactivate",
                        label: "Reactivate account",
                        icon: <UserRoundCheckIcon />,
                        onSelect: () => setAction("reactivate"),
                      }
                    : {
                        id: "deactivate",
                        label: "Deactivate account",
                        icon: <UserRoundXIcon />,
                        onSelect: () => setAction("deactivate"),
                      },
                  {
                    id: "delete",
                    label: "Delete customer",
                    icon: <Trash2Icon />,
                    onSelect: () => setAction("delete"),
                  },
                ]}
              />
            </div>
            <EditCustomerDialog
              customer={query.data}
              open={action === "edit"}
              onOpenChange={(open) => !open && setAction(null)}
            />
            <DeactivateCustomerDialog
              id={id}
              open={action === "deactivate"}
              onOpenChange={(open) => !open && setAction(null)}
            />
            <ReactivateCustomerDialog
              id={id}
              open={action === "reactivate"}
              onOpenChange={(open) => !open && setAction(null)}
            />
            <DeleteCustomerDialog
              customer={query.data}
              open={action === "delete"}
              onOpenChange={(open) => !open && setAction(null)}
            />
          </aside>
          <div className="flex min-w-0 flex-col gap-4">
            <CustomerInformation customer={query.data} />
            <CustomerHistory id={id} />
          </div>
        </div>
      )}
    </>
  )
}
