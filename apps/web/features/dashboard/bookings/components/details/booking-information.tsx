import { formatCurrency, formatDate, formatEnumLabel } from "@vaad/lib"
import { AttachmentPreviewList } from "@vaad/ui/components/attachment-preview-list"
import {
  CalculationRow,
  CalculationSummary,
  CalculationTotal,
} from "@vaad/ui/components/calculation-summary"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DescriptionList,
  DescriptionListItem,
  DescriptionListTerm,
  DescriptionListValue,
} from "@vaad/ui/components/description-list"
import { StatusBadge } from "@vaad/ui/components/status-badge"

import { paymentStatusDefinitions } from "@/features/dashboard/bookings/constants/status"
import type { CustomerBookingDetails } from "@/features/dashboard/bookings/types"

export function BookingInformation({
  booking,
}: {
  booking: CustomerBookingDetails
}) {
  return (
    <>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Booking information" />
        <DashboardSectionContent>
          <DescriptionList>
            <DescriptionListItem>
              <DescriptionListTerm>Booking ID</DescriptionListTerm>
              <DescriptionListValue>{booking.reference}</DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Payment status</DescriptionListTerm>
              <DescriptionListValue>
                <StatusBadge
                  status={booking.paymentStatus}
                  definitions={paymentStatusDefinitions}
                />
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Date requested</DescriptionListTerm>
              <DescriptionListValue>
                {formatDate(booking.requestedAt)}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Campaign status</DescriptionListTerm>
              <DescriptionListValue>
                {booking.campaign.label}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Campaign starts</DescriptionListTerm>
              <DescriptionListValue>
                {booking.campaign.startDate
                  ? formatDate(booking.campaign.startDate)
                  : "Not started yet"}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Campaign ends</DescriptionListTerm>
              <DescriptionListValue>
                {booking.campaign.endDate
                  ? formatDate(booking.campaign.endDate)
                  : "—"}
              </DescriptionListValue>
            </DescriptionListItem>
          </DescriptionList>
        </DashboardSectionContent>
      </DashboardSection>
      {booking.cancellation && (
        <DashboardSection variant="outlined">
          <DashboardSectionHeader title="Cancellation information" />
          <DashboardSectionContent>
            <DescriptionList>
              <DescriptionListItem>
                <DescriptionListTerm>Cancellation date</DescriptionListTerm>
                <DescriptionListValue>
                  {formatDate(booking.cancellation.cancelledAt)}
                </DescriptionListValue>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Cancelled by</DescriptionListTerm>
                <DescriptionListValue>
                  {booking.cancellation.cancelledBy}
                </DescriptionListValue>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Reason</DescriptionListTerm>
                <DescriptionListValue>
                  {booking.cancellation.reasonLabel ||
                    booking.cancellation.reason}
                </DescriptionListValue>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Note</DescriptionListTerm>
                <DescriptionListValue>
                  {booking.cancellation.note || "—"}
                </DescriptionListValue>
              </DescriptionListItem>
            </DescriptionList>
          </DashboardSectionContent>
        </DashboardSection>
      )}
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Brand information" />
        <DashboardSectionContent>
          <DescriptionList variant="single">
            <DescriptionListItem>
              <DescriptionListTerm>Brand name</DescriptionListTerm>
              <DescriptionListValue>
                {booking.brand.brandName}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Location</DescriptionListTerm>
              <DescriptionListValue>
                {booking.billboard.location}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Industry</DescriptionListTerm>
              <DescriptionListValue>
                {booking.brand.industry}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Campaign objective</DescriptionListTerm>
              <DescriptionListValue>
                {booking.brand.campaignObjective}
              </DescriptionListValue>
            </DescriptionListItem>
          </DescriptionList>
          <div className="mt-6 space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">
                Artworks
              </p>
              <AttachmentPreviewList
                files={booking.brand.artworks.map((file) => ({
                  url: file.url,
                  name: file.name,
                  contentType: file.contentType,
                  size: file.size,
                }))}
                emptyMessage="No artwork available"
                download
              />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Additional information
              </p>
              <p className="mt-2 text-sm whitespace-pre-wrap">
                {booking.brand.additionalInfo || "—"}
              </p>
            </div>
          </div>
        </DashboardSectionContent>
      </DashboardSection>
      <DashboardSection variant="outlined">
        <DashboardSectionHeader title="Billboard information" />
        <DashboardSectionContent>
          <DescriptionList variant="single">
            <DescriptionListItem>
              <DescriptionListTerm>Product name</DescriptionListTerm>
              <DescriptionListValue>
                {booking.billboard.productName}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Media type</DescriptionListTerm>
              <DescriptionListValue>
                {formatEnumLabel(booking.billboard.mediaType)}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Size</DescriptionListTerm>
              <DescriptionListValue>
                {booking.billboard.size}
              </DescriptionListValue>
            </DescriptionListItem>
            <DescriptionListItem>
              <DescriptionListTerm>Board location</DescriptionListTerm>
              <DescriptionListValue>
                {booking.billboard.address || booking.billboard.location}
              </DescriptionListValue>
            </DescriptionListItem>
          </DescriptionList>
        </DashboardSectionContent>
      </DashboardSection>
      {booking.payment && (
        <DashboardSection variant="outlined">
          <DashboardSectionHeader title="Payment information" />
          <DashboardSectionContent>
            <div className="grid min-w-0 gap-6 xl:grid-cols-2">
              <CalculationSummary className="min-w-0 grid-cols-[minmax(0,3fr)_minmax(max-content,1fr)]">
                <CalculationRow
                  label="Subtotal"
                  value={formatCurrency(booking.payment.subtotal)}
                />
                <CalculationRow
                  label="Discount"
                  value={formatCurrency(booking.payment.discount)}
                />
                <CalculationRow
                  label="Service fee"
                  value={formatCurrency(booking.payment.serviceFee)}
                />
                <CalculationRow
                  label={`VAT (${booking.payment.vatRate}%)`}
                  value={formatCurrency(booking.payment.vat)}
                />
                <CalculationTotal
                  tone="subtle"
                  label="Total amount"
                  value={formatCurrency(booking.payment.totalAmount)}
                />
              </CalculationSummary>
              <DescriptionList variant="single">
                <DescriptionListItem>
                  <DescriptionListTerm>Payment status</DescriptionListTerm>
                  <DescriptionListValue>
                    <StatusBadge
                      status={booking.payment.status}
                      definitions={paymentStatusDefinitions}
                    />
                  </DescriptionListValue>
                </DescriptionListItem>
                <DescriptionListItem>
                  <DescriptionListTerm>Payment method</DescriptionListTerm>
                  <DescriptionListValue>
                    {booking.payment.method || "—"}
                  </DescriptionListValue>
                </DescriptionListItem>
                <DescriptionListItem>
                  <DescriptionListTerm>Transaction ID</DescriptionListTerm>
                  <DescriptionListValue>
                    {booking.payment.transactionId || "—"}
                  </DescriptionListValue>
                </DescriptionListItem>
                <DescriptionListItem>
                  <DescriptionListTerm>Paid at</DescriptionListTerm>
                  <DescriptionListValue>
                    {booking.payment.paidAt
                      ? formatDate(booking.payment.paidAt)
                      : "—"}
                  </DescriptionListValue>
                </DescriptionListItem>
              </DescriptionList>
            </div>
          </DashboardSectionContent>
        </DashboardSection>
      )}
    </>
  )
}
