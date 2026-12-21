import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { CustomerExportButton } from "./customer-export-button"
import { CustomerMetrics } from "./customer-metrics"
import { CustomerSignupChart } from "./customer-signup-chart"
import { CustomersTable } from "./customers-table"

export function CustomersPage() {
  return (
    <>
      <DashboardPageHeader
        title="Customers"
        actions={<CustomerExportButton />}
      />
      <CustomerMetrics />
      <CustomerSignupChart />
      <CustomersTable />
    </>
  )
}
