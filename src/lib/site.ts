export const SITE = {
  name: "Hawthorne Academy",
  url: "https://school.gat6.vercel.app",
  tagline: "Curious minds, careful teaching",
  description:
    "Lorem ipsum dolor sit amet — Hawthorne Academy is a private K-12 day school built on small classes, dedicated faculty, and a warm, rigorous education.",
  address: "112 Hawthorne Lane, Maplewood, Example City",
  phone: "+1 (555) 039-2200",
  phoneHref: "tel:+15550392200",
  email: "admissions@hawthorne-academy.example.com",
  emailHref: "mailto:admissions@hawthorne-academy.example.com",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/academics", label: "Academics" },
  { href: "/faculty", label: "Faculty" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
] as const;
