"use client"

import { useLang, type Locale } from "@/lib/store/lang"
import { Clock, CheckCircle, XCircle, ArrowLeft, Users, Building2, MapPin, Info, AlertTriangle } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import Link from "next/link"
import { useState, useEffect } from "react"
import type { Package } from "@/lib/data/packages"
import { PackagesGeneralInfo } from "@/components/paquetes/packages-general-info"
import { format } from "date-fns"
import { es, enUS, ptBR } from "date-fns/locale"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { DateInfoIcon } from "@/components/ui/date-info-icon"
import { DateRange } from "react-day-picker"
import { motion, useReducedMotion } from "framer-motion"
import { Lightbox } from "@/components/ui/lightbox"
import { whatsappUrl } from "@/lib/seo/site"

const locales = { es, en: enUS, pt: ptBR }

const ui: Record<Locale, {
  back: string
  duration: string
  itinerary: string
  includes: string
  excludes: string
  book: string
  gallery: string
  price: string
  perPerson: string
  formTitle: string
  hotelLabel: string
  nameLabel: string
  namePlaceholder: string
  dateLabel: string
  paxLabel: string
  minPaxNote: string
}> = {
  es: {
    back: "Volver a paquetes",
    duration: "Duración",
    itinerary: "Itinerario Detallado",
    includes: "¿Qué incluye?",
    excludes: "No incluye",
    book: "Reservar por WhatsApp",
    gallery: "Galería de fotos",
    price: "Tarifa por persona",
    perPerson: "por persona (Hotel + Traslados)",
    formTitle: "Reserva tu paquete",
    hotelLabel: "Elige tu hotel",
    nameLabel: "Nombre completo",
    namePlaceholder: "Ej. Juan Pérez",
    dateLabel: "Fecha de viaje",
    paxLabel: "Número de personas",
    minPaxNote: "Compra mínima: 2 personas (hab. matrimonial o doble).",
  },
  en: {
    back: "Back to packages",
    duration: "Duration",
    itinerary: "Detailed Itinerary",
    includes: "What's included?",
    excludes: "Not included",
    book: "Book via WhatsApp",
    gallery: "Photo gallery",
    price: "Rate per person",
    perPerson: "per person (Hotel + Transfers)",
    formTitle: "Book your package",
    hotelLabel: "Choose your hotel",
    nameLabel: "Full name",
    namePlaceholder: "e.g. John Doe",
    dateLabel: "Travel date",
    paxLabel: "Number of people",
    minPaxNote: "Minimum booking: 2 people (matrimonial or twin room).",
  },
  pt: {
    back: "Voltar para pacotes",
    duration: "Duração",
    itinerary: "Itinerário Detalhado",
    includes: "O que está incluído?",
    excludes: "Não inclui",
    book: "Reservar pelo WhatsApp",
    gallery: "Galeria de fotos",
    price: "Tarifa por pessoa",
    perPerson: "por pessoa (Hotel + Traslados)",
    formTitle: "Reserve seu pacote",
    hotelLabel: "Escolha seu hotel",
    nameLabel: "Nome completo",
    namePlaceholder: "Ex. João Silva",
    dateLabel: "Data de viagem",
    paxLabel: "Número de pessoas",
    minPaxNote: "Compra mínima: 2 pessoas (quarto de casal ou duplo).",
  },
}

export function PackageDetailClient({ pkg }: { pkg: Package }) {
  const { locale } = useLang()
  const tr = pkg.translations[locale]
  const label = ui[locale]

  const [selectedHotel, setSelectedHotel] = useState(pkg.hotelRates[0]?.hotel ?? "")
  const [name, setName] = useState("")
  const [date, setDate] = useState<DateRange | undefined>(undefined)
  const [pax, setPax] = useState("2")

  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  const currentRate =
    pkg.hotelRates.find((r) => r.hotel === selectedHotel) ?? pkg.hotelRates[0]

  useEffect(() => {
    if (!api) return
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault()

    let formattedDate = "No especificada"
    if (date?.from) {
      if (date.to) {
        formattedDate = `${format(date.from, "PPP", { locale: locales[locale] })} - ${format(date.to, "PPP", { locale: locales[locale] })}`
      } else {
        formattedDate = format(date.from, "PPP", { locale: locales[locale] })
      }
    }

    let message = ""
    if (locale === "es") {
      message = `Hola, quiero reservar el *${tr.name}*.\n\n🏨 Hotel: ${currentRate.hotel} (S/ ${currentRate.price.toFixed(2)} p/p)\n👤 Nombre: ${name}\n📅 Fecha: ${formattedDate}\n👥 Personas: ${pax}\n\nPor favor, bríndenme más información.`
    } else if (locale === "en") {
      message = `Hello, I'd like to book the *${tr.name}*.\n\n🏨 Hotel: ${currentRate.hotel} (S/ ${currentRate.price.toFixed(2)} p/p)\n👤 Name: ${name}\n📅 Date: ${formattedDate}\n👥 People: ${pax}\n\nPlease provide more information.`
    } else {
      message = `Olá, gostaria de reservar o *${tr.name}*.\n\n🏨 Hotel: ${currentRate.hotel} (S/ ${currentRate.price.toFixed(2)} p/p)\n👤 Nome: ${name}\n📅 Data: ${formattedDate}\n👥 Pessoas: ${pax}\n\nPor favor, me dê mais informações.`
    }

    window.open(whatsappUrl(message), "_blank")
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Image */}
      <div className="relative h-[42vh] min-h-[300px] overflow-hidden sm:h-[55vh] sm:min-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url(${pkg.image})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-28 left-6 md:left-12 z-10">
          <Link
            href="/paquetes"
            className="flex items-center gap-2 rounded-full bg-black/50 px-5 py-2.5 text-sm font-medium text-white hover:bg-black/70 transition-colors backdrop-blur-md border border-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            {label.back}
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20 space-y-12 lg:space-y-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10 rounded-3xl bg-background p-5 shadow-2xl border border-border/50 sm:p-8 md:p-12">
            {/* Title */}
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary mb-4">
                {tr.badge}
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-6 leading-tight">
                {tr.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground border-b border-border pb-6 sm:gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground/70">
                      {label.duration}
                    </span>
                    <span className="text-foreground font-bold">{tr.duration}</span>
                  </span>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="flex flex-wrap gap-3">
                  {pkg.hotelRates.map((rate) => (
                    <span
                      key={rate.hotel}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-muted/50 px-3 py-1.5 text-xs font-semibold text-foreground border border-border/60"
                    >
                      <Building2 className="h-3.5 w-3.5 text-primary" />
                      {rate.hotel}: <strong className="text-primary">S/ {rate.price.toFixed(2)}</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                {tr.longDescription}
              </p>
            </div>

            {/* Detailed Itinerary */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                {label.itinerary}
              </h2>
              {/* Nota general del itinerario */}
              {tr.itineraryNote && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm font-medium leading-relaxed text-foreground/80">
                    {tr.itineraryNote}
                  </p>
                </div>
              )}

              {/* Timeline vertical con entrada escalonada */}
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent sm:left-8"
                />
                <div className="space-y-5">
                  {tr.itinerary.map((dayItem, i) => (
                    <motion.div
                      key={dayItem.day}
                      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{
                        duration: 0.55,
                        delay: reduceMotion ? 0 : i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div className="relative flex gap-4 sm:gap-5">
                        {/* Nodo del día */}
                        <div className="relative z-10 flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg shadow-primary/25 ring-4 ring-background transition-transform duration-300 hover:scale-105 sm:h-16 sm:w-16">
                          <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-secondary sm:text-[9px]">
                            Día
                          </span>
                          <span className="text-lg font-extrabold leading-none sm:text-2xl">
                            {i + 1}
                          </span>
                        </div>

                        {/* Card del día */}
                        <div className="flex-1 rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-300 hover:border-secondary/40 hover:shadow-md md:p-6">
                          <div className="mb-3 flex flex-wrap items-center gap-2.5">
                            <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                              {dayItem.day}
                            </span>
                            <h3 className="text-base font-bold leading-snug text-foreground md:text-lg">
                              {dayItem.title}
                            </h3>
                          </div>
                          <ul className="space-y-2.5">
                            {dayItem.activities.map((act, idx) => (
                              <li
                                key={idx}
                                className="group/item flex items-start gap-2.5 text-sm text-foreground/85 transition-colors hover:text-foreground"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary transition-transform duration-300 group-hover/item:scale-150" />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                          {dayItem.note && (
                            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300/60 bg-amber-50 px-3.5 py-3">
                              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                              <p className="text-xs font-semibold leading-relaxed text-amber-900">
                                {dayItem.note}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Includes & Excludes */}
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">{label.includes}</h2>
                <ul className="space-y-3">
                  {tr.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-foreground bg-primary/5 p-3.5 rounded-xl border border-primary/10"
                    >
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">{label.excludes}</h2>
                <ul className="space-y-3">
                  {tr.excludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-muted-foreground bg-muted/40 p-3.5 rounded-xl border border-border/60"
                    >
                      <XCircle className="h-5 w-5 text-destructive/80 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Gallery Section */}
            {pkg.images && pkg.images.length > 0 && (
              <div className="pt-8 border-t border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">{label.gallery}</h2>
                <div className="px-2 sm:px-6 lg:px-12">
                  <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-4">
                      {pkg.images.map((img, idx) => (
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
          </div>

          {/* Booking Sidebar / Form */}
          <div className="lg:col-span-1">
            <div className="rounded-3xl border border-border/50 bg-card p-5 shadow-2xl sm:p-8 lg:sticky lg:top-32">
              <div className="mb-6 border-b border-border pb-6">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  {label.price}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-foreground">
                    S/ {currentRate.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{label.perPerson}</p>
              </div>

              <h3 className="text-xl font-bold mb-5">{label.formTitle}</h3>

              <form onSubmit={handleBook} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{label.hotelLabel}</label>
                  <div className="grid grid-cols-1 gap-2">
                    {pkg.hotelRates.map((rate) => {
                      const active = rate.hotel === currentRate.hotel
                      return (
                        <button
                          key={rate.hotel}
                          type="button"
                          onClick={() => setSelectedHotel(rate.hotel)}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-all ${
                            active
                              ? "border-primary bg-primary/10 text-foreground font-semibold"
                              : "border-border bg-background text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-primary" />
                            {rate.hotel}
                          </span>
                          <span className="font-bold text-primary">S/ {rate.price.toFixed(2)}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{label.nameLabel}</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={label.namePlaceholder}
                    className="flex h-11 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>

                <div className="space-y-2 flex flex-col">
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                    {label.dateLabel} <DateInfoIcon />
                  </label>
                  <DatePickerWithRange date={date} setDate={setDate} />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{label.paxLabel}</label>
                  <Select value={pax} onValueChange={setPax}>
                    <SelectTrigger className="w-full h-11">
                      <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} personas
                        </SelectItem>
                      ))}
                      <SelectItem value="10+">10+ personas</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">{label.minPaxNote}</p>
                </div>

                <button
                  type="submit"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-base font-bold text-white hover:bg-[#20b858] transition-all shadow-lg shadow-[#25D366]/20"
                >
                  <FaWhatsapp className="h-5 w-5" />
                  {label.book}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Lightbox */}
        {lightboxIndex !== null && pkg.images && (
          <Lightbox
            key={lightboxIndex}
            images={pkg.images}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            alt={tr.name}
          />
        )}

        {/* Common Hotels & Terms Info */}
        <PackagesGeneralInfo />
      </div>
    </div>
  )
}
