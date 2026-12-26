import { Button } from "./button"
import { EmptyState } from "./empty-state"

export type SectionErrorProps = {
  isNotFound?: boolean
  entityName?: string
  onRetry: () => void
}

export function SectionError({
  isNotFound = false,
  entityName = "Record",
  onRetry,
}: SectionErrorProps) {
  if (isNotFound) {
    return (
      <EmptyState
        media={null}
        title={`${entityName} not found`}
        description={`This ${entityName.toLowerCase()} may have been deleted or is no longer available.`}
      />
    )
  }

  return (
    <EmptyState
      media={null}
      title="We couldn’t load this section"
      description="Please try again."
      actions={
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      }
    />
  )
}
