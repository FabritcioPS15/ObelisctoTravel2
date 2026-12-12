"use client"

import { useState, useRef, useEffect, useMemo } from "react"
import Link from "next/link"
import { Search, X, MapPin, Package as PackageIcon } from "lucide-react"
import { tours } from "@/lib/data/tours"
import { packages } from "@/lib/data/packages"
import { useLang, type Locale } from "@/lib/store/lang"

const ui: Record<
  Locale,
  { placeholder: string; noResults: string; tourBadge: string; pkgBadge: string; resultsCount: string }
> = {
  es: {
    placeholder: "Buscar tours o paquetes...",
    noResults: "No se encontraron resultados.",
    tourBadge: "Tour",
    pkgBadge: "Paquete",
    resultsCount: "resultados encontrados",
  },
  en: {
    placeholder: "Search tours or packages...",
    noResults: "No results found.",
    tourBadge: "Tour",
    pkgBadge: "Package",
    resultsCount: "results found",
  },
  pt: {
    placeholder: "Buscar tours ou pacotes...",
    noResults: "Nenhum resultado encontrado.",
    tourBadge: "Tour",
    pkgBadge: "Pacote",
    resultsCount: "resultados encontrados",
  },
}

interface HeaderSearchProps {
  scrolled?: boolean
  onNavigate?: () => void
  fullWidth?: boolean
}

export function HeaderSearch({
  scrolled = false,
  onNavigate,
  fullWidth = false,
}: HeaderSearchProps) {
  const { locale } = useLang()
  const label = ui[locale]
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []

    const matchedTours = tours
      .filter((t) => {
        const tr = t.translations[locale]
        return (
          tr.name.toLowerCase().includes(q) ||
          tr.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        )
      })
      .map((t) => ({
        type: "tour" as const,
        href: `/tours/${t.slug}`,
        name: t.translations[locale].name,
        description: t.translations[locale].description,
        price: t.price,
        meta: t.translations[locale].duration,
      }))

    const matchedPackages = packages
      .filter((p) => {
        const tr = p.translations[locale]
        return (
          tr.name.toLowerCase().includes(q) ||
          tr.description.toLowerCase().includes(q)
        )
      })
      .map((p) => ({
        type: "package" as const,
        href: `/paquetes/${p.slug}`,
        name: p.translations[locale].name,
        description: p.translations[locale].description,
        price: p.price,
        meta: p.translations[locale].duration,
      }))

    return [...matchedPackages, ...matchedTours].slice(0, 10)
  }, [query, locale])

  return (
    <div
      ref={containerRef}
      className={`relative ${fullWidth ? "w-full" : "w-56 xl:w-64"}`}
    >
      <div className="relative flex items-center">
        <Search
          className={`pointer-events-none absolute left-3 h-4 w-4 ${
            scrolled && !fullWidth ? "text-white/70" : "text-muted-foreground"
          }`}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          placeholder={label.placeholder}
          className={`h-9 w-full rounded-xl border pl-9 pr-8 font-sans text-xs sm:text-sm outline-none transition-all ${
            scrolled && !fullWidth
              ? "border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:border-secondary focus:bg-white/15"
              : "border-border/70 bg-background/80 text-foreground placeholder:text-muted-foreground focus:border-primary"
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Limpiar búsqueda"
            className={`absolute right-2.5 p-0.5 rounded-full transition-colors ${
              scrolled && !fullWidth
                ? "text-white/70 hover:text-white"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {open && query.trim().length > 0 && (
        <div
          className={`absolute top-full mt-2.5 z-50 rounded-3xl border border-border/60 bg-background/95 font-sans backdrop-blur-xl shadow-2xl shadow-black/10 overflow-hidden text-foreground ${
            fullWidth ? "left-0 right-0" : "right-0 w-[min(92vw,540px)]"
          }`}
        >
          {results.length === 0 ? (
            <div className="px-5 py-6 text-center text-sm text-muted-foreground">
              {label.noResults}
            </div>
          ) : (
            <>
              <div className="px-4 py-2 bg-muted/40 border-b border-border/50 font-sans text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {results.length} {label.resultsCount}
              </div>
              <ul className="max-h-[420px] overflow-y-auto divide-y divide-border/40">
                {results.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        setOpen(false)
                        setQuery("")
                        onNavigate?.()
                      }}
                      className="flex items-start justify-between gap-4 px-4 py-3 hover:bg-primary/5 transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary mt-0.5">
                          {item.type === "package" ? (
                            <PackageIcon className="h-4 w-4" />
                          ) : (
                            <MapPin className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-sm font-medium text-foreground">
                              {item.name}
                            </p>
                            <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                              {item.type === "package" ? label.pkgBadge : label.tourBadge}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                            {item.description}
                          </p>
                          <p className="text-[11px] text-muted-foreground/80 mt-0.5">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-primary shrink-0 pt-0.5">
                        S/ {item.price}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  )
}
