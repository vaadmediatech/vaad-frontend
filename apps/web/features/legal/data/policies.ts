import type { LegalPolicy } from "../components/legal-policy-page"

export const legalPolicies = {
  advertiser: {
    title: "Advertisers Booking Policy",
    introduction:
      "This policy describes the proposed booking process for advertisers using VAAD+.",
    sections: [
      {
        heading: "Booking requests",
        body: "Advertisers should select a board, provide accurate campaign details and confirm the requested dates. Availability may change until the booking is confirmed.",
      },
      {
        heading: "Pricing and confirmation",
        body: "Review the quoted price, campaign dates and any applicable production or installation charges before accepting a booking. The confirmed quote should specify payment terms.",
      },
      {
        heading: "Campaign artwork",
        body: "Advertisers are responsible for having the rights and approvals needed to use their submitted artwork. Artwork may require review before installation.",
      },
      {
        heading: "Changes and cancellations",
        body: "Contact the team promptly if campaign dates or artwork need to change. Any cancellation charges or refund terms should be stated in the confirmed booking agreement.",
      },
    ],
  },
  partner: {
    title: "Media Partner Policy",
    introduction:
      "This policy outlines expectations for media partners listing advertising inventory on VAAD+.",
    sections: [
      {
        heading: "Listing accuracy",
        body: "Partners should provide accurate board locations, dimensions, photographs, prices and availability, and update information when it changes.",
      },
      {
        heading: "Authority to list",
        body: "Partners should have the rights and permissions required to offer each listed advertising placement.",
      },
      {
        heading: "Campaign delivery",
        body: "Partners should coordinate confirmed placements and notify the team of interruptions or changes affecting delivery.",
      },
      {
        heading: "Commercial agreements",
        body: "Payment, settlement, responsibilities and dispute procedures should be set out in the applicable partner agreement.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    introduction:
      "This draft describes how personal information may be handled when you use VAAD+.",
    sections: [
      {
        heading: "Information collected",
        body: "Account registration, booking requests, contact messages and newsletter subscriptions may include your name, email address, phone number and campaign details. Technical information may be processed to operate and secure the service.",
      },
      {
        heading: "How information is used",
        body: "Information may be used to manage accounts, respond to requests, coordinate bookings, protect the platform and send newsletters to subscribers.",
      },
      {
        heading: "Sharing and retention",
        body: "Information may be shared with service providers and media partners when needed to deliver a requested service. Retention should reflect the purpose of collection and applicable legal obligations.",
      },
      {
        heading: "Your choices and rights",
        body: "Subject to applicable law, you may request access, correction or deletion of your personal data, object to certain processing or withdraw consent. Contact the team at info@niasalon.com to make a request.",
      },
      {
        heading: "Complaints",
        body: "You may also raise a data protection complaint with the Nigeria Data Protection Commission.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    introduction:
      "These draft terms describe the use of the VAAD+ website and services.",
    sections: [
      {
        heading: "Using the platform",
        body: "Provide accurate information and use the platform lawfully. Keep your account credentials secure and notify the team if you suspect unauthorized access.",
      },
      {
        heading: "Listings and availability",
        body: "Board information and prices may change. A booking is subject to confirmation and the terms of the applicable quote or agreement.",
      },
      {
        heading: "Content and rights",
        body: "You remain responsible for content you submit and must have permission to use it. Platform branding and materials remain the property of their respective owners.",
      },
      {
        heading: "Service issues",
        body: "Report errors or disputes to the team so they can be reviewed. Any remedies and liability terms should be set out in the applicable agreement and comply with law.",
      },
      {
        heading: "Contact",
        body: "For questions about these terms, contact info@niasalon.com.",
      },
    ],
  },
} satisfies Record<string, LegalPolicy>
