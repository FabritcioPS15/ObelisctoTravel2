"use client"

import { Fragment } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLang } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"
import { hotels } from "@/lib/data/hotels"
import { packages } from "@/lib/data/packages"
import { tours } from "@/lib/data/tours"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface BreadcrumbItemData {
  label: string
  href?: string
}

const humanizeSegment = (segment: string) =>
  segment
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

export function SiteBreadcrumb() {
  const pathname = usePathname()
  const { locale } = useLang()
  const tr = t(locale)
  const segments = pathname.split("/").filter(Boolean)

  if (segments.length === 0) return null

  const routeLabels: Record<string, string> = {
    "/nosotros": tr.nav.about,
    "/servicios": tr.nav.services,
    "/servicios/transporte": tr.transporte.heroBadge,
    "/paquetes": tr.nav.packages,
    "/tours": tr.nav.tours,
    "/vuelos": tr.nav.flights,
    "/contacto": tr.nav.contact,
    "/hoteles": locale === "en" ? "Hotels" : locale === "pt" ? "Hotéis" : "Hoteles",
    "/experiencias": locale === "en" ? "Experiences" : locale === "pt" ? "Experiências" : "Experiencias",
    "/experiencias/aventura": locale === "en" ? "Adventure" : "Aventura",
    "/guias": locale === "en" ? "Guides" : locale === "pt" ? "Guias" : "Guías",
  }

  const items: BreadcrumbItemData[] = [
    { label: tr.nav.home, href: "/" },
    ...segments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`
      const isLast = index === segments.length - 1
      let label: string | undefined

      if (index === 1) {
        if (segments[0] === "tours") {
          label = tours.find((tour) => tour.slug === segment)?.translations[locale].name
        } else if (segments[0] === "paquetes") {
          label = packages.find((pkg) => pkg.slug === segment)?.translations[locale].name
        } else if (segments[0] === "hoteles") {
          label = hotels.find((hotel) => hotel.id === segment)?.translations[locale].name
        }
      }

      return {
        label: label ?? routeLabels[href] ?? humanizeSegment(segment),
        href: isLast ? undefined : href,
      }
    }),
  ]

  return (
    <div className="border-b border-border/60 bg-background/90">
      <div className="mx-auto max-w-[1400px] px-4 py-3 sm:px-6 lg:px-8">
        <Breadcrumb>
          <BreadcrumbList className="gap-1.5 text-sm sm:gap-2.5">
            {items.map((item, index) => (
              <Fragment key={`${item.label}-${index}`}>
                {index > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  {item.href ? (
                    <BreadcrumbLink asChild className="font-medium">
                      <Link href={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  )
}
