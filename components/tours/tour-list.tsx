"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Search, Clock, Users, Filter, ArrowRight, X } from "lucide-react"
import { useLang, type Locale } from "@/lib/store/lang"
import { tours, tourCategories, type TourCategory } from "@/lib/data/tours"
import { ScrollAnimation } from "@/components/ui/scroll-animation"

const ui: Record<
  Locale,
  {
    book: string
    perPerson: string
    all: string
    searchLabel: string
    searchPlaceholder: string
    filterLabel: string
    tipTitle: string
    tipText: string
    results: string
    foundOne: string
    foundMany: string
    clearSearch: string
    noResultsTitle: string
    noResultsText: string
    resetFilters: string
  }
> = {
  es: {
    book: "Ver detalles del tour",
    perPerson: "por persona",
    all: "Todos",
    searchLabel: "Buscar tours",
    searchPlaceholder: "Ej: cascadas, historia...",
    filterLabel: "Filtrar por categoría",
    tipTitle: "Consejo",
    tipText: "Usa el buscador para encontrar tours específicos o filtra por categoría según tus intereses.",
    results: "Tours",
    foundOne: "tour encontrado",
    foundMany: "tours encontrados",
    clearSearch: "Limpiar búsqueda",
    noResultsTitle: "No se encontraron tours",
    noResultsText: "Intenta ajustar tu búsqueda o seleccionar otra categoría.",
    resetFilters: "Mostrar todos los tours",
  },
  en: {
    book: "View tour details",
    perPerson: "per person",
    all: "All",
    searchLabel: "Search tours",
    searchPlaceholder: "E.g.: waterfalls, history...",
    filterLabel: "Filter by category",
    tipTitle: "Tip",
    tipText: "Use the search box to find specific tours or filter by category based on your interests.",
    results: "Tours",
    foundOne: "tour found",
    foundMany: "tours found",
    clearSearch: "Clear search",
    noResultsTitle: "No tours found",
    noResultsText: "Try adjusting your search or selecting another category.",
    resetFilters: "Show all tours",
  },
  pt: {
    book: "Ver detalhes do tour",
    perPerson: "por pessoa",
    all: "Todos",
    searchLabel: "Buscar tours",
    searchPlaceholder: "Ex.: cachoeiras, história...",
    filterLabel: "Filtrar por categoria",
    tipTitle: "Dica",
    tipText: "Use a busca para encontrar tours específicos ou filtre por categoria conforme seus interesses.",
    results: "Tours",
    foundOne: "tour encontrado",
    foundMany: "tours encontrados",
    clearSearch: "Limpar busca",
    noResultsTitle: "Nenhum tour encontrado",
    noResultsText: "Tente ajustar sua busca ou selecionar outra categoria.",
    resetFilters: "Mostrar todos os tours",
  },
}

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()

const isTourCategory = (value: string | null): value is TourCategory =>
  tourCategories.some((category) => category.id === value)

export function TourList() {
  const { locale } = useLang()
  const label = ui[locale]

  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("cat")
  const queryParam = searchParams.get("q")
  const [searchQuery, setSearchQuery] = useState(queryParam ?? "")
  const [selectedCategory, setSelectedCategory] = useState<TourCategory | "all">(() =>
    isTourCategory(categoryParam) ? categoryParam : "all"
  )

  useEffect(() => {
    setSelectedCategory(isTourCategory(categoryParam) ? categoryParam : "all")
  }, [categoryParam])

  useEffect(() => {
    setSearchQuery(queryParam ?? "")
  }, [queryParam])

  const categoryLabels = Object.fromEntries(
    tourCategories.map((category) => [category.id, category.labels[locale]])
  ) as Record<TourCategory, string>

  const selectCategory = (category: TourCategory | "all") => {
    setSelectedCategory(category)

    const params = new URLSearchParams(window.location.search)
    if (category === "all") {
      params.delete("cat")
    } else {
      params.set("cat", category)
    }

    const query = params.toString()
    window.history.replaceState(
      null,
      "",
      query ? `${window.location.pathname}?${query}` : window.location.pathname
    )
  }

  const normalizedQuery = normalizeText(searchQuery.trim())
  const filteredTours = tours.filter((tour) => {
    const translation = tour.translations[locale]
    const matchesCategory = selectedCategory === "all" || tour.category === selectedCategory
    const searchableText = normalizeText(
      [
        translation.name,
        translation.description,
        translation.longDescription,
        translation.highlights.join(" "),
        categoryLabels[tour.category],
      ].join(" ")
    )
    const matchesSearch = normalizedQuery === "" || searchableText.includes(normalizedQuery)

    return matchesCategory && matchesSearch
  })

  const hasActiveFilters = searchQuery.trim() !== "" || selectedCategory !== "all"

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <aside className="w-full flex-shrink-0 lg:w-72">
        <div className="space-y-6 lg:sticky lg:top-8">
          <div className="space-y-3">
            <label htmlFor="tour-search" className="text-sm font-semibold text-foreground">
              {label.searchLabel}
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="tour-search"
                type="search"
                placeholder={label.searchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full rounded-xl border border-border bg-background px-10 py-3 text-sm outline-none transition-all focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={label.clearSearch}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <fieldset className="space-y-3">
            <legend className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Filter className="h-4 w-4" />
              {label.filterLabel}
            </legend>

            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                selectedCategory === "all"
                  ? "border-primary/20 bg-primary/10 text-primary shadow-sm"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <span>{label.all}</span>
              <span className="text-xs font-normal opacity-75">({tours.length})</span>
            </button>

            {tourCategories.map((category) => {
              const count = tours.filter((tour) => tour.category === category.id).length
              const isActive = selectedCategory === category.id

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => selectCategory(category.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "border-primary/20 bg-primary/10 text-primary shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <span>{category.labels[locale]}</span>
                  <span className="text-xs font-normal opacity-75">({count})</span>
                </button>
              )
            })}
          </fieldset>

          <div className="space-y-2 rounded-xl border border-border bg-muted/30 p-4">
            <h4 className="text-sm font-semibold text-foreground">{label.tipTitle}</h4>
            <p className="text-xs leading-relaxed text-muted-foreground">{label.tipText}</p>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-foreground">
              {selectedCategory === "all" ? label.results : categoryLabels[selectedCategory]}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredTours.length}{" "}
              {filteredTours.length === 1 ? label.foundOne : label.foundMany}
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                selectCategory("all")
              }}
              className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              {label.resetFilters}
            </button>
          )}
        </div>

        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTours.map((tour, index) => {
              const translation = tour.translations[locale]

              return (
                <ScrollAnimation key={tour.slug} delay={0.05 * (index % 3)}>
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${tour.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      <div className="absolute left-4 top-4">
                        <span className="inline-block rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                          {categoryLabels[tour.category]}
                        </span>
                      </div>

                      <div className="absolute right-4 top-4">
                        <div className="flex flex-col items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-lg ring-1 ring-black/5">
                          <span className="text-sm font-semibold text-primary">
                            S/ {tour.price.toFixed(2)}
                          </span>
                          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                            {label.perPerson}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="mb-2 text-xl font-normal leading-snug text-foreground transition-colors group-hover:text-primary">
                        {translation.name}
                      </h3>
                      <p className="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {translation.description}
                      </p>

                      <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-muted/30 p-3 text-xs font-medium text-foreground sm:text-sm">
                        <span className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0 text-primary" />
                          {translation.duration}
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          <Users className="h-4 w-4 shrink-0 text-primary" />
                          {translation.groupSize}
                        </span>
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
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
        ) : (
          <div className="rounded-xl border border-border bg-muted/30 p-12 text-center">
            <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold text-foreground">{label.noResultsTitle}</h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">{label.noResultsText}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                selectCategory("all")
              }}
              className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {label.resetFilters}
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
