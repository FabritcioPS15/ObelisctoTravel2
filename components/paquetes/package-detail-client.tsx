"use client"

import { useLang, type Locale } from "@/lib/store/lang"
import { Clock, CheckCircle, XCircle, ArrowLeft, Users, Building2, MapPin } from "lucide-react"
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
      <div className="relative h-[55vh] min-h-[400px] overflow-hidden">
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
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 -mt-20 relative z-20 space-y-20">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12 rounded-3xl bg-background p-8 md:p-12 shadow-2xl border border-border/50">
            {/* Title */}
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary mb-4">
                {tr.badge}
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl mb-6 leading-tight">
                {tr.name}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-muted-foreground border-b border-border pb-6">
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
              <div className="space-y-4">
                {tr.itinerary.map((dayItem) => (
                  <div
                    key={dayItem.day}
                    className="rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                        {dayItem.day}
                      </span>
                      <h3 className="text-lg font-bold text-foreground">{dayItem.title}</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-foreground/85">
                      {dayItem.activities.map((act, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                    {dayItem.note && (
                      <p className="mt-3 pt-3 border-t border-border/50 text-xs text-muted-foreground">
                        {dayItem.note}
                      </p>
                    )}
                  </div>
                ))}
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
                <div className="px-12">
                  <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-4">
                      {pkg.images.map((img, idx) => (
                        <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3">
                          <div className="relative aspect-video rounded-2xl overflow-hidden group">
                            <div
                              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                              style={{ backgroundImage: `url(${img})` }}
                            />
                          </div>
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
            <div className="sticky top-32 rounded-3xl border border-border/50 bg-card p-8 shadow-2xl">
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

        {/* Common Hotels & Terms Info */}
        <PackagesGeneralInfo />
      </div>
    </div>
  )
}
