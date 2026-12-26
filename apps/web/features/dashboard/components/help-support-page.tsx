import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@vaad/ui/components/item"
import { MailIcon, PhoneCallIcon } from "lucide-react"

import { CopyButton } from "@/components/copy-button"
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/svg-icons"
import {
  supportContact,
  type SupportContactAction,
  supportContactMethods,
  supportSocialLinks,
} from "@/constants/support-contact"

function SupportActionLink({
  href,
  label,
  children,
}: {
  href: `mailto:${string}` | `tel:${string}`
  label: string
  children: React.ReactNode
}) {
  return (
    <Button
      render={<a href={href} aria-label={label} />}
      nativeButton={false}
      variant="ghost-primary"
      size="icon-sm"
    >
      {children}
    </Button>
  )
}

function ContactAction({ action }: { action: SupportContactAction }) {
  if (action === "call") {
    return (
      <SupportActionLink
        href={`tel:${supportContact.phone.dial}`}
        label="Call support"
      >
        <PhoneCallIcon aria-hidden="true" />
      </SupportActionLink>
    )
  }

  if (action === "whatsapp") {
    return (
      <CopyButton
        value={supportContact.phone.display}
        label="WhatsApp number"
        variant="ghost-primary"
      />
    )
  }

  return (
    <SupportActionLink
      href={`mailto:${supportContact.email}`}
      label="Email support"
    >
      <MailIcon aria-hidden="true" />
    </SupportActionLink>
  )
}

export function HelpSupportPage() {
  return (
    <>
      <DashboardPageHeader title="Help & Support" />
      <DashboardSection>
        <DashboardSectionHeader title="Contact Our Support Team" />
        <DashboardSectionContent>
          <ItemGroup>
            {supportContactMethods.map(({ title, description, action }) => (
              <Item
                key={title}
                role="listitem"
                variant="outline"
                size="comfortable"
              >
                <ItemContent>
                  <ItemTitle>{title}</ItemTitle>
                  <ItemDescription>{description}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ContactAction action={action} />
                </ItemActions>
              </Item>
            ))}

            <Item role="listitem" variant="outline" size="comfortable">
              <ItemContent>
                <ItemTitle>Social Media</ItemTitle>
                <ItemDescription>
                  Connect with VAAD on social media.
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                {supportSocialLinks.map(({ name, href, icon }) => (
                  <Button
                    key={name}
                    render={
                      <a
                        href={href}
                        aria-label={`VAAD on ${name}`}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                    nativeButton={false}
                    variant="ghost-primary"
                    size="icon-sm"
                  >
                    {icon === "instagram" && (
                      <InstagramIcon aria-hidden="true" className="size-5" />
                    )}
                    {icon === "facebook" && (
                      <FacebookIcon aria-hidden="true" className="size-5" />
                    )}
                    {icon === "linkedin" && (
                      <LinkedInIcon aria-hidden="true" className="size-5" />
                    )}
                  </Button>
                ))}
              </ItemActions>
            </Item>
          </ItemGroup>
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
