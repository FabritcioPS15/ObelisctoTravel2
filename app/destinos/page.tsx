"use client"

import Link from "next/link"
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import { PageBanner } from "@/components/ui/page-banner"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { tours, tourCategories } from "@/lib/data/tours"
import { useLang } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80"

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80"

export default function DestinosPage() {
  const { locale } = useLang()
  const tr = t(locale)

  const categories = tourCategories.map((cat) => {
    const categoryTours = tours.filter((tour) => tour.category === cat.id)
    return {
      ...cat,
      count: categoryTours.length,
      image: categoryTours[0]?.image || FALLBACK_IMAGE,
      featured: categoryTours[0],
    }
  })

  const ui = {
    es: {
      tours: "tours",
      explore: "Explorar destino",
      total: "experiencias disponibles",
    },
    en: {
      tours: "tours",
      explore: "Explore destination",
      total: "experiences available",
    },
    pt: {
      tours: "tours",
      explore: "Explorar destino",
      total: "experiências disponíveis",
    },
  }[locale]

  return (
    <div>
      <PageBanner
        pageKey="destinos"
        backgroundImage={BANNER_IMAGE}
        className="h-[42vh] min-h-[340px]"
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8 lg:py-24">
        <div className="mb-12 max-w-2xl">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <MapPin className="h-3.5 w-3.5" />
            Ayacucho · Perú
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {tr.banners.destinos.title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            {tr.banners.destinos.subtitle}
          </p>
          <p className="mt-4 text-sm font-medium text-primary">
            {tours.length} {ui.total}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, index) => (
            <ScrollAnimation key={cat.id} delay={0.05 * index} className="h-full">
              <Link
                href={`/tours?cat=${cat.id}`}
                className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl bg-foreground"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-opacity duration-300 group-hover:from-black/90" />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>

                <div className="relative flex flex-col p-6">
                  <span className="mb-3 inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {cat.count} {ui.tours}
                  </span>
                  <h3 className="text-2xl font-bold leading-snug text-white">
                    {cat.labels[locale]}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">
                    {cat.tagline[locale]}
                  </p>
                  {cat.featured && (
                    <p className="mt-3 line-clamp-1 text-xs text-white/60">
                      {cat.featured.translations[locale].name}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center text-sm font-semibold text-secondary transition-colors group-hover:text-white">
                    {ui.explore}
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </ScrollAnimation>
          ))}
        </div>
      </section>
    </div>
  )
}
