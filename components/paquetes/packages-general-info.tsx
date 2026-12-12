"use client"

import { Building2, Clock, CheckCircle, Info, Phone, ChevronDown } from "lucide-react"
import { useState } from "react"
import { useLang, type Locale } from "@/lib/store/lang"
import { packageHotels, packageTerms } from "@/lib/data/packages"
import { siteConfig, whatsappUrl } from "@/lib/seo/site"

const ui: Record<
  Locale,
  {
    hotelsTitle: string
    hotelsSubtitle: string
    checkInOut: string
    termsTitle: string
    contactTitle: string
    contactHours: string
  }
> = {
  es: {
    hotelsTitle: "Características de los Hoteles",
    hotelsSubtitle: "Alojamiento seleccionado según tu paquete en habitación matrimonial o doble.",
    checkInOut: "Check-in: 11:00 a. m. | Check-out: 10:30 a. m.",
    termsTitle: "Términos, Condiciones y Recomendaciones",
    contactTitle: "Contacto Obelisco Travel S.A.C.",
    contactHours: "Atención de 8:00 a. m. a 8:30 p. m.",
  },
  en: {
    hotelsTitle: "Hotel Options & Features",
    hotelsSubtitle: "Selected accommodations according to your package (matrimonial or twin room).",
    checkInOut: "Check-in: 11:00 a.m. | Check-out: 10:30 a.m.",
    termsTitle: "Terms, Conditions & Recommendations",
    contactTitle: "Contact Obelisco Travel S.A.C.",
    contactHours: "Service hours: 8:00 a.m. to 8:30 p.m.",
  },
  pt: {
    hotelsTitle: "Características dos Hotéis",
    hotelsSubtitle: "Hospedagem selecionada conforme seu pacote em quarto de casal ou duplo.",
    checkInOut: "Check-in: 11:00 | Check-out: 10:30",
    termsTitle: "Termos, Condições e Recomendações",
    contactTitle: "Contato Obelisco Travel S.A.C.",
    contactHours: "Atendimento das 8:00 às 20:30",
  },
}

export function PackagesGeneralInfo() {
  const { locale } = useLang()
  const label = ui[locale]
  const [openTerm, setOpenTerm] = useState<string | null>(null)

  return (
    <div className="space-y-16">
      {/* Hotels */}
      <div>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {label.hotelsTitle}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">{label.hotelsSubtitle}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <Clock className="h-4 w-4" />
            {label.checkInOut}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {packageHotels.map((hotel) => {
            const tr = hotel.translations[locale]
            return (
              <div
                key={hotel.name}
                className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{hotel.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-5">{tr.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {tr.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* Terms & Conditions */}
      <div>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {label.termsTitle}
          </h2>
        </div>

        <div className="mx-auto max-w-4xl space-y-3">
          {packageTerms.map((term) => {
            const tr = term.translations[locale]
            const isOpen = openTerm === term.key
            return (
              <div
                key={term.key}
                className={`rounded-2xl border bg-card transition-colors duration-300 ${
                  isOpen ? "border-primary/40 shadow-md" : "border-border shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenTerm(isOpen ? null : term.key)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isOpen ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Info className="h-5 w-5" />
                    </span>
                    <span className="text-base font-bold text-foreground md:text-lg">
                      {tr.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pl-[4.5rem] text-sm leading-relaxed text-muted-foreground md:pl-[5.25rem]">
                      {tr.content}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-foreground">{label.contactTitle}</p>
              <p className="text-sm text-muted-foreground">{label.contactHours}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {siteConfig.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappSecondary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-primary/30 bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              {siteConfig.phoneSecondary}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
