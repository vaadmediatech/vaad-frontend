import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@vaad/ui/components/item"
import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"

import { settingsNavigation } from "../navigation"

export function SettingsPage() {
  return (
    <>
      <DashboardPageHeader title="Settings" />
      <DashboardSection variant="outlined">
        <DashboardSectionContent>
          <nav aria-label="Settings">
            <ItemGroup>
              {settingsNavigation.map(
                ({ title, description, href, icon: Icon }) => (
                  <Item
                    key={href}
                    variant="outline"
                    size="default"
                    render={<Link href={href} />}
                  >
                    <ItemMedia
                      variant="icon"
                      className="translate-y-0 self-center group-has-data-[slot=item-description]/item:translate-y-0 group-has-data-[slot=item-description]/item:self-center"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{title}</ItemTitle>
                      <ItemDescription>{description}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <ChevronRightIcon
                        aria-hidden="true"
                        className="size-4 text-muted-foreground"
                      />
                    </ItemActions>
                  </Item>
                )
              )}
            </ItemGroup>
          </nav>
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
