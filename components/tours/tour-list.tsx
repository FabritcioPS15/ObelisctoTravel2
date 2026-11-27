"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Clock, Users, ArrowRight } from "lucide-react"
import { useLang, type Locale } from "@/lib/store/lang"
import { tours, tourCategories, type TourCategory } from "@/lib/data/tours"
import { ScrollAnimation } from "@/components/ui/scroll-animation"

const ui: Record<Locale, { book: string; perPerson: string; all: string }> = {
  es: { book: "Ver detalles del tour", perPerson: "por persona", all: "Todos" },
  en: { book: "View tour details", perPerson: "per person", all: "All" },
  pt: { book: "Ver detalhes do tour", perPerson: "por pessoa", all: "Todos" },
}

export function TourList() {
  const { locale } = useLang()
  const label = ui[locale]
  const [selectedCategory, setSelectedCategory] = useState<TourCategory | "all">("all")

  useEffect(() => {
    const catParam = new URLSearchParams(window.location.search).get("cat")
    if (catParam && tourCategories.some((c) => c.id === catParam)) {
      setSelectedCategory(catParam as TourCategory)
    }
  }, [])

  const categoryLabels = Object.fromEntries(
    tourCategories.map((cat) => [cat.id, cat.labels[locale]])
  ) as Record<TourCategory, string>

  const filteredTours =
    selectedCategory === "all"
      ? tours
      : tours.filter((tour) => tour.category === selectedCategory)

  return (
    <div>
      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
            selectedCategory === "all"
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-card text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground"
          }`}
        >
          {label.all} ({tours.length})
        </button>

        {tourCategories.map((cat) => {
          const count = tours.filter((t) => t.category === cat.id).length
          const isActive = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat.labels[locale]} ({count})
            </button>
          )
        })}
      </div>

      {/* Tours Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredTours.map((tour, index) => {
          const tr = tour.translations[locale]

          return (
            <ScrollAnimation key={tour.slug} delay={0.05 * (index % 3)}>
              <Link
                href={`/tours/${tour.slug}`}
                className="group flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${tour.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white border border-white/15">
                      {categoryLabels[tour.category]}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="flex flex-col items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-lg ring-1 ring-black/5">
                      <span className="text-sm font-semibold text-primary">
                        S/ {tour.price.toFixed(2)}
                      </span>
                      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                        {label.perPerson}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-normal text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                    {tr.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1 line-clamp-3">
                    {tr.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm font-medium text-foreground mb-5 p-3 bg-muted/30 rounded-xl border border-border/50">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary shrink-0" />
                      {tr.duration}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <Users className="h-4 w-4 text-primary shrink-0" />
                      {tr.groupSize}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-auto border-t border-border pt-5">
                    <span className="text-sm font-semibold text-primary group-hover:underline">
                      {label.book}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollAnimation>
          )
        })}
      </div>
    </div>
  )
}
