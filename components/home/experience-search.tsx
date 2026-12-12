"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, ArrowRight } from "lucide-react"
import { tourCategories, type TourCategory } from "@/lib/data/tours"
import { useLang } from "@/lib/store/lang"

const ui = {
  es: {
    title: "¿Qué experiencia buscas?",
    placeholder: "Destino, aventura, cultura...",
    allCategories: "Todas las categorías",
    button: "Buscar tours",
    chipsTitle: "Explora por categoría",
  },
  en: {
    title: "What experience are you looking for?",
    placeholder: "Destination, adventure, culture...",
    allCategories: "All categories",
    button: "Search tours",
    chipsTitle: "Explore by category",
  },
  pt: {
    title: "Que experiência você procura?",
    placeholder: "Destino, aventura, cultura...",
    allCategories: "Todas as categorias",
    button: "Buscar tours",
    chipsTitle: "Explore por categoria",
  },
} as const

export function ExperienceSearch() {
  const { locale } = useLang()
  const label = ui[locale]
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<TourCategory | "">("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (category) params.set("cat", category)
    const qs = params.toString()
    router.push(qs ? `/tours?${qs}` : "/tours")
  }

  return (
    <section className="relative z-20 -mt-10 pb-14">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="rounded-2xl border border-border/60 bg-card/95 p-5 shadow-xl backdrop-blur-md sm:p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground">{label.title}</h2>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 lg:flex-row lg:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={label.placeholder}
                className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TourCategory | "")}
              className="h-12 rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20 lg:w-64"
            >
              <option value="">{label.allCategories}</option>
              {tourCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.labels[locale]}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
            >
              {label.button}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {label.chipsTitle}:
            </span>
            {tourCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => router.push(`/tours?cat=${cat.id}`)}
                className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                {cat.labels[locale]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
