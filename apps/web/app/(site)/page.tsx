import { Button } from "@vaad/ui/components/button"
import { Input } from "@vaad/ui/components/input"
import { Select } from "@vaad/ui/components/select"
import { Tooltip } from "@vaad/ui/components/tooltip"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Project ready!</h1>
          <p>You may now add components and start building.</p>
          <p>We&apos;ve already added the button component for you.</p>
          <Input />
          <Select />
          <Tooltip />

          <Button className="mt-2">Create Button</Button>
        </div>
      </div>
    </div>
  )
}
