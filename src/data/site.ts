export const site = {
  name: "Leapstar",
  url: "https://theleapstar.com",
  email: "info@theleapstar.com",
  phone: "469-251-2324",
  phoneHref: "tel:+14692512324",
  city: "Frisco, Texas",
  tagline: "Building Great Mindsets",
  /** Student sign-in and dashboard live on this site. */
  portalUrl: "/sign-in",
  dashboardUrl: "/dashboard",
  /** From the footer of the old theleapstar.com. TODO(content): the Instagram URL once the account is ready. */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/leapstar/" },
    { label: "Facebook", href: "https://www.facebook.com/share/1E2WawyjQz/?mibextid=wwXIfr" },
  ],
} as const;

export const mainNav = [
  { label: "Events", href: "/events" },
  { label: "Pathways", href: "/pathways" },
  { label: "Speakers", href: "/speakers" },
  { label: "Library", href: "/library" },
  { label: "About", href: "/about" },
  { label: "Speak with us", href: "/speak" },
] as const;

export const footerNav = [
  {
    title: "Programs",
    links: [
      { label: "Upcoming sessions", href: "/events" },
      { label: "Past sessions", href: "/events/archive" },
      { label: "Meet the speakers", href: "/speakers" },
      { label: "Nine pathways", href: "/pathways" },
      { label: "Field trips", href: "/pathways#field-trips" },
      { label: "Books and podcasts", href: "/library" },
      { label: "Gallery", href: "/moments" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Speak or host with us", href: "/speak" },
      { label: "Volunteer", href: "/join" },
      { label: "Partner with us", href: "/speak#partner" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Families",
    links: [
      { label: "Student sign in", href: site.portalUrl },
      { label: "FAQ", href: "/faq" },
      { label: "About Leapstar", href: "/about" },
    ],
  },
] as const;

/** The small print row at the very bottom of every page. */
export const legalNav = [
  { label: "Privacy", href: "/privacy" },
  { label: "Children's privacy", href: "/childrens-privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Acceptable use", href: "/acceptable-use" },
] as const;
