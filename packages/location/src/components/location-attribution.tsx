import type { LocationAttribution as AttributionItem } from "@vaad/location/schemas"

export type LocationAttributionProps = {
  items: readonly AttributionItem[]
}

export function LocationAttribution({ items }: LocationAttributionProps) {
  return (
    <p className="text-xs text-muted-foreground">
      {items.map((item, index) => (
        <span key={item.href}>
          {index > 0 && " · "}
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            {item.label}
          </a>
        </span>
      ))}
    </p>
  )
}
