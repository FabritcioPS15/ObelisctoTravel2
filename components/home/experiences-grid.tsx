"use client";

import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { tours, tourCategories } from "@/lib/data/tours"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { useLang } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80"

export function ExperiencesGrid() {
  const { locale } = useLang();
  const translations = t(locale).experiencesGrid;

  const categories = tourCategories.map((cat) => {
    const categoryTours = tours.filter((tour) => tour.category === cat.id)
    return {
      ...cat,
      count: categoryTours.length,
      image: categoryTours[0]?.image || FALLBACK_IMAGE,
    }
  })

  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {translations.title}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {translations.subtitle}
            </p>
          </div>
          <Link
            href="/tours"
            className="inline-flex w-fit items-center text-sm font-medium text-primary hover:underline"
          >
            {translations.viewAll}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat, index) => (
            <ScrollAnimation key={cat.id} delay={0.05 * index} className="h-full">
              <Link
                href={`/tours?cat=${cat.id}`}
                className="group relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl bg-foreground"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-opacity duration-300 group-hover:from-black/90" />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>

                <div className="relative flex flex-col p-5">
                  <span className="mb-2 inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {cat.count} {cat.count === 1 ? "tour" : "tours"}
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-white">
                    {cat.labels[locale]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/75">
                    {cat.tagline[locale]}
                  </p>
                  <span className="mt-3 inline-flex items-center text-sm font-medium text-secondary transition-colors group-hover:text-white">
                    {translations.viewMore}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </ScrollAnimation>
          ))}

          {/* View all tours card */}
          <ScrollAnimation delay={0.4} className="h-full">
            <Link
              href="/tours"
              className="group flex h-full min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-6 text-center transition-all duration-300 hover:border-primary/60 hover:bg-primary/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                <ArrowRight className="h-5 w-5" />
              </span>
              <span className="text-base font-semibold text-foreground">
                {tours.length} tours
              </span>
              <span className="text-sm text-muted-foreground">
                {translations.viewAll}
              </span>
            </Link>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
