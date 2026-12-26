export const supportContact = {
  phone: {
    display: "+234 8098016152",
    dial: "+2348098016152",
  },
  email: "info@vaad.com.ng",
} as const

export const supportContactMethods = [
  {
    title: "Call Us",
    description: "Speak directly with our support team.",
    action: "call",
  },
  {
    title: "WhatsApp",
    description: "Chat with our support team.",
    action: "whatsapp",
  },
  {
    title: "Email Us",
    description: "Send us your questions or complaints.",
    action: "email",
  },
] as const

export type SupportContactAction =
  (typeof supportContactMethods)[number]["action"]

export const supportSocialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/vaadmedialtd/",
    icon: "instagram",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/vaadmedia/",
    icon: "facebook",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/vaad-com-ng/",
    icon: "linkedin",
  },
] as const
