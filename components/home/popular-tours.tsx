"use client"

import Link from "next/link"
import { ArrowRight, Clock, MapPin } from "lucide-react"
import { tours, tourCategories } from "@/lib/data/tours"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { useLang } from "@/lib/store/lang"

const ui = {
  es: { title: "Tours populares", subtitle: "Las experiencias más reservadas por nuestros viajeros.", viewAll: "Ver todos los tours", perPerson: "por persona", viewDetails: "Ver detalles" },
  en: { title: "Popular tours", subtitle: "The experiences most booked by our travelers.", viewAll: "View all tours", perPerson: "per person", viewDetails: "View details" },
  pt: { title: "Tours populares", subtitle: "As experiências mais reservadas pelos nossos viajantes.", viewAll: "Ver todos os tours", perPerson: "por pessoa", viewDetails: "Ver detalhes" },
} as const

export function PopularTours() {
  const { locale } = useLang()
  const label = ui[locale]

  // One representative tour per category, in category order
  const popular = tourCategories
    .map((cat) => tours.find((tour) => tour.category === cat.id))
    .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour))
    .slice(0, 6)

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {label.title}
            </h2>
            <p className="mt-2 text-muted-foreground">{label.subtitle}</p>
          </div>
          <Link
            href="/tours"
            className="inline-flex w-fit items-center text-sm font-medium text-primary hover:underline"
          >
            {label.viewAll}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((tour, index) => {
            const tTr = tour.translations[locale]
            const catLabel = tourCategories.find((c) => c.id === tour.category)?.labels[locale]
            return (
              <ScrollAnimation key={tour.slug} delay={0.05 * index} className="h-full">
                <Link
                  href={`/tours/${tour.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${tour.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    {catLabel && (
                      <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur-sm">
                        {catLabel}
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-bold text-primary shadow-md">
                      S/ {tour.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {tTr.name}
                    </h3>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {tTr.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        Ayacucho
                      </span>
                    </div>
                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                      <span className="text-xs text-muted-foreground">{label.perPerson}</span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        {label.viewDetails}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollAnimation>
            )
          })}
        </div>
      </div>
    </section>
  )
}
