// ─── Site-wide SEO configuration ──────────────────────────────────────────────
// Define NEXT_PUBLIC_SITE_URL in production with the real domain (no trailing slash).

export const siteConfig = {
  name: "Obelisco Travel",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://obeliscotravel.pe").replace(/\/$/, ""),
  title: "Obelisco Travel | Tours Privados y Aventura en Ayacucho, Perú",
  description:
    "Agencia de tours en Ayacucho, Perú. Tours privados, City Tour, sitios Wari, Vilcashuamán, cascadas y aventura con guías certificados. Precios claros y reserva por WhatsApp.",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+51 983 076 161",
  phoneSecondary: process.env.NEXT_PUBLIC_CONTACT_PHONE_2 || "+51 940 253 243",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "51983076161",
  whatsappSecondary: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER_2 || "51940253243",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@obeliscotravel.pe",
  address: {
    street: process.env.NEXT_PUBLIC_CONTACT_STREET || "Jr. Lima 123",
    locality: "Ayacucho",
    region: "Ayacucho",
    country: "PE",
  },
  image: "/HeroImage.jpeg",
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  },
  keywords: [
    "tours Ayacucho",
    "tours en Ayacucho",
    "tours baratos Ayacucho",
    "tours confiables Ayacucho",
    "agencia de tours en Ayacucho",
    "tours provincia de Ayacucho",
    "tours privados Ayacucho",
    "turismo Ayacucho Perú",
    "City Tour Ayacucho",
    "Obelisco Travel",
  ],
} as const

export type SocialNetwork = "Facebook" | "Instagram" | "YouTube"

// Only configured profiles are rendered / published. Empty values are ignored
// so the site never exposes dead "#" links or invented social accounts.
const configuredSocials: { name: SocialNetwork; url: string }[] = [
  { name: "Facebook", url: siteConfig.social.facebook },
  { name: "Instagram", url: siteConfig.social.instagram },
  { name: "YouTube", url: siteConfig.social.youtube },
]

export const socialLinks = configuredSocials.filter(
  (item) => item.url.trim().length > 0
)

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString()
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
