import {
  CalculationRow,
  CalculationSummary,
  CalculationTotal,
} from "@vaad/ui/components/calculation-summary"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import { StatusBadge } from "@vaad/ui/components/status-badge"

export function PaymentPreview() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Payment Information" />
      <DashboardSectionContent>
        <div className="grid gap-6 md:grid-cols-2">
          <CalculationSummary>
            <CalculationRow label="Subtotal" value="₦500,000" />
            <CalculationRow label="Discount" value="₦100,000" />
            <CalculationRow label="VAT charges" value="₦50,000" />
            <CalculationTotal label="Total Amount" value="₦450,000" />
          </CalculationSummary>
          <CalculationSummary>
            <CalculationRow
              label="Payment Status"
              value={<StatusBadge status="paid" appearance="text" />}
            />
            <CalculationRow label="Payment Method" value="Card" />
            <CalculationRow label="Transaction ID" value="TXN-123456" />
          </CalculationSummary>
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
