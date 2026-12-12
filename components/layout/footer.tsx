"use client"

import Link from "next/link"
import { useLang } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"
import {
  Facebook,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import Image from "next/image"
import { siteConfig, socialLinks, whatsappUrl, type SocialNetwork } from "@/lib/seo/site"

const socialIcons: Record<SocialNetwork, LucideIcon> = {
  Facebook,
  Instagram,
  YouTube: Youtube,
}

const serviceLinks = [
  { href: "/servicios/transporte", es: "Transporte turístico", en: "Tourist transport", pt: "Transporte turístico" },
  { href: "/tours", es: "Tours guiados", en: "Guided tours", pt: "Passeios guiados" },
  { href: "/hoteles", es: "Hoteles y hospedajes", en: "Hotels & stays", pt: "Hotéis e hospedagens" },
  { href: "/paquetes", es: "Paquetes todo incluido", en: "All-inclusive packages", pt: "Pacotes tudo incluído" },
  { href: "/experiencias", es: "Experiencias privadas", en: "Private experiences", pt: "Experiências privadas" },
  { href: "/guias", es: "Guías turísticos", en: "Tour guides", pt: "Guias turísticos" },
]

export function Footer() {
  const { locale } = useLang()
  const tr = t(locale)

  const exploreLinks = [
    { href: "/", label: tr.nav.home },
    { href: "/nosotros", label: tr.nav.about },
    { href: "/destinos", label: tr.nav.destinos },
    { href: "/tours", label: tr.nav.tours },
    { href: "/paquetes", label: tr.nav.packages },
    { href: "/servicios", label: tr.nav.services },
    { href: "/contacto", label: tr.nav.contact },
  ]

  return (
    <footer className="relative mt-auto overflow-hidden bg-primary text-primary-foreground">
      {/* Top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-secondary/60 to-transparent" />

      <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center group">
              <Image
                src="/Logo.png"
                alt="Obelisco Travel"
                width={140}
                height={70}
                className="h-14 w-auto transition-transform duration-200 group-hover:scale-105"
              />
            </Link>
            <p className="mt-4 hidden max-w-sm text-sm font-light leading-relaxed text-white/70 sm:block">
              {tr.footer.description}
            </p>
            {socialLinks.length > 0 && (
              <div className="mt-5 flex gap-2.5">
                {socialLinks.map(({ name, url }) => {
                  const Icon = socialIcons[name]
                  return (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Obelisco Travel en ${name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:-translate-y-0.5 hover:bg-secondary hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">
              {tr.footer.explore}
            </h3>
            <ul className="space-y-2.5 text-sm font-light">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-secondary transition-all duration-200 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="hidden sm:block lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">
              {locale === "en" ? "Services" : locale === "pt" ? "Serviços" : "Servicios"}
            </h3>
            <ul className="space-y-2.5 text-sm font-light">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-secondary transition-all duration-200 group-hover:w-3" />
                    {link[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">
              {tr.footer.contact}
            </h3>
            <ul className="space-y-3 text-sm font-light text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span>{`${siteConfig.address.street}, ${siteConfig.address.locality}, Perú`}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-secondary" />
                <div className="flex flex-wrap gap-x-2">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-secondary"
                  >
                    {siteConfig.phone}
                  </a>
                  <span className="text-white/30">/</span>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappSecondary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-secondary"
                  >
                    {siteConfig.phoneSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-secondary" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-secondary"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>

            <a
              href={whatsappUrl("Hola, quiero información sobre sus tours en Ayacucho")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#20b858] hover:shadow-lg hover:shadow-[#25D366]/25"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Obelisco Travel S.A.C. {tr.footer.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/servicios" className="transition-colors hover:text-secondary">
              {tr.footer.terms}
            </Link>
            <Link href="/nosotros" className="transition-colors hover:text-secondary">
              {tr.footer.privacy}
            </Link>
            <span className="text-secondary/90 font-normal">
              {tr.footer.masterGuide}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
