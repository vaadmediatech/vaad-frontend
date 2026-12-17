import { Button } from "./button"
import { EmptyState } from "./empty-state"

export type SectionErrorProps = { onRetry: () => void }

export function SectionError({ onRetry }: SectionErrorProps) {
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
