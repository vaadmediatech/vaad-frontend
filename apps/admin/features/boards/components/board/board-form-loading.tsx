import { LoadingButton } from "@vaad/ui/components/loading-button"

export function BoardFormLoading() {
  return (
    <div
      className="flex min-h-72 w-full items-center justify-center"
      role="status"
    >
      <LoadingButton type="button" variant="ghost" pending>
        Initializing your form…
      </LoadingButton>
    </div>
  )
}
