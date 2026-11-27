"use client"

import Link from "next/link"
import { useLang } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, type LucideIcon } from "lucide-react"
import Image from "next/image"
import { siteConfig, socialLinks, type SocialNetwork } from "@/lib/seo/site"

const socialIcons: Record<SocialNetwork, LucideIcon> = {
  Facebook,
  Instagram,
  YouTube: Youtube,
}

export function Footer() {
  const { locale } = useLang()
  const tr = t(locale)

  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10 mt-auto">
      <div className="mx-auto max-w-[1400px] px-4 py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center group">
              <Image
                src="/Logo.png"
                alt="Obelisco Travel"
                width={140}
                height={70}
                className="h-14 w-auto transition-transform duration-200 group-hover:scale-105"
              />
            </Link>
            <p className="max-w-sm text-sm font-light text-white/75 leading-relaxed">
              {tr.footer.description}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-2.5 pt-1">
                {socialLinks.map(({ name, url }) => {
                  const Icon = socialIcons[name]
                  return (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Obelisco Travel en ${name}`}
                      className="h-9 w-9 flex items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-secondary hover:text-white transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-lg tracking-wider text-white mb-4">
              {tr.footer.explore}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-light">
              <li>
                <Link href="/" className="text-white/70 hover:text-secondary transition-colors">
                  {tr.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="text-white/70 hover:text-secondary transition-colors">
                  {tr.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/tours" className="text-white/70 hover:text-secondary transition-colors">
                  {tr.nav.tours}
                </Link>
              </li>
              <li>
                <Link href="/paquetes" className="text-white/70 hover:text-secondary transition-colors">
                  {tr.nav.packages}
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-white/70 hover:text-secondary transition-colors">
                  {tr.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-white/70 hover:text-secondary transition-colors">
                  {tr.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-lg tracking-wider text-white mb-4">
              {tr.footer.contact}
            </h3>
            <ul className="space-y-3 text-sm font-light text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>{`${siteConfig.address.street}, ${siteConfig.address.locality}, Perú`}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-secondary shrink-0" />
                <div className="flex flex-wrap gap-x-2">
                  <a
                    href="https://wa.me/51983076161"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors"
                  >
                    +51 983 076 161
                  </a>
                  <span className="text-white/30">/</span>
                  <a
                    href="https://wa.me/51940253243"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors"
                  >
                    +51 940 253 243
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-secondary shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-secondary transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} Obelisco Travel S.A.C. {tr.footer.rights}.
          </p>
          <p className="text-secondary/90 font-normal">
            {tr.footer.masterGuide}
          </p>
        </div>
      </div>
    </footer>
  )
}
