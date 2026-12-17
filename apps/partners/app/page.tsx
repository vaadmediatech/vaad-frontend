import { SessionGate } from "@vaad/auth/client"

export default function Page() {
  return (
    <SessionGate
      audience="media-partners"
      loginHref="/auth/login"
      renewHref="/auth/renew"
    >
      <main className="p-6">
        <h1 className="text-heading-3 font-semibold">VAAD Media Partners</h1>
        <p>Workspace ready for implementation.</p>
      </main>
    </SessionGate>
  )
}
