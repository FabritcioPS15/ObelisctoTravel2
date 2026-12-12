"use client"

import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { PackageList } from "@/components/paquetes/package-list"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { useLang } from "@/lib/store/lang"

const ui = {
  es: {
    badge: "Todo incluido",
    title: "Paquetes turísticos",
    subtitle: "Hotel, traslados y tours guiados en una sola reserva. La forma más completa de vivir Ayacucho.",
    viewAll: "Ver todos los paquetes",
  },
  en: {
    badge: "All inclusive",
    title: "Tour packages",
    subtitle: "Hotel, transfers and guided tours in a single booking. The most complete way to experience Ayacucho.",
    viewAll: "View all packages",
  },
  pt: {
    badge: "Tudo incluído",
    title: "Pacotes turísticos",
    subtitle: "Hotel, traslados e passeios guiados em uma só reserva. A forma mais completa de viver Ayacucho.",
    viewAll: "Ver todos os pacotes",
  },
} as const

export function PackagesPreview() {
  const { locale } = useLang()
  const label = ui[locale]

  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <ScrollAnimation>
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                <Sparkles className="h-3.5 w-3.5" />
                {label.badge}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {label.title}
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">{label.subtitle}</p>
            </div>
            <Link
              href="/paquetes"
              className="inline-flex w-fit items-center text-sm font-medium text-primary hover:underline"
            >
              {label.viewAll}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </ScrollAnimation>

        <PackageList />
      </div>
    </section>
  )
}
