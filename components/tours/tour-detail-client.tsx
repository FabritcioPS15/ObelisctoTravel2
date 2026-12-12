"use client"

import { useLang, type Locale } from "@/lib/store/lang"
import { MapPin, Clock, Users, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import Link from "next/link"
import { useState, useEffect } from "react"
import { format } from "date-fns"
import { es, enUS, ptBR } from "date-fns/locale"
import { tourCategories, tours, type Tour } from "@/lib/data/tours"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CalendarIcon } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"
import { Lightbox } from "@/components/ui/lightbox"
import { whatsappUrl } from "@/lib/seo/site"

const ui: Record<Locale, {
  back: string; duration: string; group: string; highlights: string;
  includes: string; book: string; gallery: string; price: string; perPerson: string; nameLabel: string; dateLabel: string; pickDate: string;
}> = {
  es: { back: "Volver a tours", duration: "Duración", group: "Grupo", highlights: "Puntos Destacados", includes: "¿Qué incluye?", book: "Reservar por WhatsApp", gallery: "Galería de fotos", price: "Precio", perPerson: "por persona", nameLabel: "Nombre completo", dateLabel: "Fecha deseada", pickDate: "Seleccionar fecha" },
  en: { back: "Back to tours", duration: "Duration", group: "Group", highlights: "Highlights", includes: "What's included?", book: "Book via WhatsApp", gallery: "Photo gallery", price: "Price", perPerson: "per person", nameLabel: "Full name", dateLabel: "Desired date", pickDate: "Pick a date" },
  pt: { back: "Voltar para tours", duration: "Duração", group: "Grupo", highlights: "Destaques", includes: "O que está incluído?", book: "Reservar pelo WhatsApp", gallery: "Galeria de fotos", price: "Preço", perPerson: "por pessoa", nameLabel: "Nome completo", dateLabel: "Data desejada", pickDate: "Escolha uma data" },
}

import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { DateInfoIcon } from "@/components/ui/date-info-icon"
import { DateRange } from "react-day-picker"

export function TourDetailClient({ tour }: { tour: Tour }) {
  const { locale } = useLang()
  const tr = tour.translations[locale]
  const label = ui[locale]
  const [activeImg, setActiveImg] = useState(0)

  const [name, setName] = useState("")
  const [date, setDate] = useState<DateRange | undefined>(undefined)

  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!api) return
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const relatedTours = tours
    .filter((t) => t.category === tour.category && t.slug !== tour.slug)
    .slice(0, 3)

  const dateLocales = { es, en: enUS, pt: ptBR }

  const handleWhatsApp = () => {
    let formattedDate = "No definida";
    if (date?.from) {
      if (date.to) {
        formattedDate = `${format(date.from, "PPP", { locale: dateLocales[locale] })} - ${format(date.to, "PPP", { locale: dateLocales[locale] })}`;
      } else {
        formattedDate = format(date.from, "PPP", { locale: dateLocales[locale] });
      }
    }
    const personalizedMsg = `Hola, me llamo ${name || "un viajero"}. Me interesa reservar el tour "${tr.name}" para la fecha: ${formattedDate}. ¿Me pueden dar más información?`;
    window.open(whatsappUrl(personalizedMsg), "_blank");
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Image */}
      <div className="relative h-[42vh] min-h-[300px] overflow-hidden sm:h-[55vh] sm:min-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url(${tour.image})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-28 left-6 md:left-12 z-10">
          <Link href="/tours" className="flex items-center gap-2 rounded-full bg-black/50 px-5 py-2.5 text-sm font-medium text-white hover:bg-black/70 transition-colors backdrop-blur-md border border-white/10">
            <ArrowLeft className="h-4 w-4" />
            {label.back}
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Main Content */}
          <ScrollAnimation delay={0.1} className="lg:col-span-2 space-y-10 rounded-3xl bg-background p-5 shadow-2xl border border-border/50 sm:p-8 md:p-12">
            {/* Title */}
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary mb-4">
                {tourCategories.find((c) => c.id === tour.category)?.labels[locale] ?? "Tour"}
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-6 leading-tight">
                {tr.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground border-b border-border pb-6 sm:gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground/70">{label.duration}</span>
                    <span className="text-foreground">{tr.duration}</span>
                  </span>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground/70">{label.group}</span>
                    <span className="text-foreground">{tr.groupSize}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                {tr.longDescription}
              </p>
            </div>

            {/* Highlights */}
            <div className="bg-muted/30 rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                {label.highlights}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {tr.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-3 text-base text-foreground font-medium bg-background p-4 rounded-xl border border-border/50 shadow-sm">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Includes */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">{label.includes}</h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {tr.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base text-foreground bg-primary/5 p-4 rounded-xl">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery Section */}
            {tour.images && tour.images.length > 0 && (
              <div className="pt-8 border-t border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">{label.gallery}</h2>
                <div className="px-2 sm:px-6 lg:px-12">
                  <Carousel 
                    setApi={setApi} 
                    opts={{ align: "start", loop: true }}
                    className="w-full"
                  >
                    <CarouselContent className="-ml-4">
                      {tour.images.map((img, idx) => (
                        <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3">
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl"
                            aria-label={`Ampliar imagen ${idx + 1}`}
                          >
                            <div 
                              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                              style={{ backgroundImage: `url(${img})` }}
                            />
                          </button>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                  <div className="py-4 flex justify-center gap-2">
                    {Array.from({ length: count }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => api?.scrollTo(i)}
                        className={`h-2 w-2 rounded-full transition-all ${
                          i === current ? "bg-primary w-6" : "bg-primary/30"
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </ScrollAnimation>

          {/* Booking Sidebar */}
          <ScrollAnimation delay={0.2} className="lg:col-span-1">
            <div className="rounded-3xl border border-border/50 bg-card p-5 shadow-2xl sm:p-8 lg:sticky lg:top-32">
              <div className="mb-8">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">{label.price}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-extrabold text-foreground">S/ {tour.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{label.perPerson}</p>
              </div>

              {/* Booking Form */}
              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">{label.nameLabel}</label>
                  <Input
                    placeholder="Ej. Juan Pérez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl bg-background"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1.5">{label.dateLabel} <DateInfoIcon /></label>
                  <DatePickerWithRange date={date} setDate={setDate} />
                </div>
              </div>

              <button
                onClick={handleWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-bold text-white hover:bg-[#20b858] hover:scale-[1.02] transition-all shadow-lg shadow-[#25D366]/20"
              >
                <FaWhatsapp className="h-6 w-6" />
                {label.book}
              </button>

              <div className="mt-8 pt-8 border-t border-border">
                <Link href="/contacto" className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline">
                  {locale === "es" ? "Diseñar un tour a medida" : locale === "en" ? "Design a custom tour" : "Desenhar um tour sob medida"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>

        {/* Lightbox */}
        {lightboxIndex !== null && tour.images && (
          <Lightbox
            key={lightboxIndex}
            images={tour.images}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            alt={tr.name}
          />
        )}

        {/* Related tours */}
        {relatedTours.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-8 text-2xl font-bold text-foreground md:text-3xl">
              {locale === "es" ? "Tours relacionados" : locale === "en" ? "Related tours" : "Tours relacionados"}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTours.map((related) => {
                const rTr = related.translations[locale]
                return (
                  <Link
                    key={related.slug}
                    href={`/tours/${related.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${related.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1 text-sm font-bold text-primary shadow-md">
                        S/ {related.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {rTr.name}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        {rTr.duration}
                      </p>
                      <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
                        {locale === "es" ? "Ver tour" : locale === "en" ? "View tour" : "Ver tour"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
