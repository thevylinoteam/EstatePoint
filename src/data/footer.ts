// Fictional data for demo purposes only.

export type FooterLink = { label: string; href: string };

export type FooterColumn = { title: string; links: FooterLink[] };

// Placeholder photo until /images/cta/cta-home.webp exists. Alt text
// describes the placeholder.
export const cta = {
  heading: "Find a home you'll love coming back to",
  text: "Explore a simulated tour request using fictional information only. No real agent will contact you.",
  button: { label: "Schedule a tour", href: "/contact?type=tour" },
  image: "/images/hero-desktop.jpg",
  imageAlt: "Bright living room opening onto a deck with sea views",
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Pages",
    links: [
      { label: "About", href: "/about" },
      { label: "Properties", href: "/properties" },
      { label: "Neighborhoods", href: "/neighborhoods" },
      { label: "Agents", href: "/agents" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "Reviews", href: "/#reviews" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export const newsletter = {
  title: "Try the newsletter demo",
  label: "Email address",
  placeholder: "Enter a fictional email address",
  button: "Subscribe",
  error: "Enter a valid email address",
  success: "Demo complete. No email was sent and no subscription was created.",
};

export const footerBottom = {
  copyright: "EstatePoint · Personal showcase curated by Archana Yadav",
  contact: "Educational demo · No real transactions",
  disclaimer:
    "EstatePoint is a fictional, non-commercial demonstration adapted from Haven (MIT). Original copyright and license remain in the source repository. Do not enter real personal data.",
  socialLabel: "Social media",
  social: [] as FooterLink[],
};
