import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, BadgeCheck, ShieldCheck, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TourList } from "@/components/tours/tour-list"
import { PageBanner } from "@/components/ui/page-banner"
import { JsonLd } from "@/components/seo/json-ld"
import { toursPageSchema } from "@/lib/seo/schema"
import { siteConfig, whatsappUrl } from "@/lib/seo/site"

const faqs: { question: string; answer: string }[] = [
  {
    question: "¿Cuáles son los mejores tours en Ayacucho?",
    answer:
      "Los tours más elegidos son el City Tour Ayacucho, la Cultura Wari y Quinua, Vilcashuamán, la Cueva de Pikimachay y las Cascadas de Millpu. Todos incluyen guía oficial de turismo, movilidad y entradas.",
  },
  {
    question: "¿Hay tours baratos en Ayacucho?",
    answer:
      "Sí. Tenemos tours económicos en Ayacucho desde S/ 35 por persona, como el City Tour Ayacucho, y experiencias desde S/ 50 como la Cultura Wari y Quinua. El precio publicado incluye guía, movilidad turística y entradas. Consulta descuentos para grupos.",
  },
  {
    question: "¿Qué tours puedo hacer en la provincia de Ayacucho?",
    answer:
      "Además de la ciudad, ofrecemos tours por la provincia de Ayacucho a Quinua y el sitio Wari, Vilcashuamán, Huanta y Pikimachay, Sarhua, Cangallo, y las cascadas de Millpu y Ruqruqa.",
  },
  {
    question: "¿Por qué son tours confiables en Ayacucho?",
    answer:
      "Somos una agencia local de Ayacucho. Trabajamos con guías oficiales y Master Guides certificados, movilidad turística, entradas incluidas y protocolos de seguridad. Publicamos el precio por persona antes de reservar, sin costos ocultos.",
  },
  {
    question: "¿Hacen tours privados en Ayacucho?",
    answer:
      "Sí. Diseñamos tours privados e itinerarios a medida para parejas, familias y grupos, con horarios y lugares adaptados a ti. Escríbenos por WhatsApp o usa el formulario de contacto para recibir una propuesta.",
  },
  {
    question: "¿Cuánto duran los tours en Ayacucho?",
    answer:
      "Tenemos tours de medio día, de día completo y experiencias de 2 días como la Casa de los Pitufos en Pampachiri. La duración exacta de cada salida está indicada en su ficha.",
  },
  {
    question: "¿Buscaste «tours aycucho», «turs ayacuco» o «tourings ayacucho»?",
    answer:
      "Son formas frecuentes de escribir «tours Ayacucho». En esta página encontrarás todos nuestros tours en Ayacucho y su provincia, con precios, duración y detalles actualizados.",
  },
  {
    question: "¿Cómo reservo un tour en Ayacucho?",
    answer:
      "Elige un tour, revisa el precio y haz clic en «Reservar por WhatsApp». También puedes escribirnos a info@obeliscotravel.pe o usar la sección de contacto para recibir una propuesta personalizada.",
  },
]

export const metadata: Metadata = {
  title: "Tours en Ayacucho | Tours Baratos y Confiables | Obelisco Travel",
  description:
    "Reserva tours en Ayacucho y su provincia con guías certificados. City Tour, Wari, Vilcashuamán, Millpu y más. Tours baratos, precios claros y reserva por WhatsApp.",
  keywords: [
    "tours Ayacucho",
    "tours en Ayacucho",
    "tours baratos Ayacucho",
    "tours confiables Ayacucho",
    "tours provincia de Ayacucho",
    "agencia de tours Ayacucho",
    "tourings Ayacucho",
    "turs Ayacuco",
    "tours Aycucho",
    "City Tour Ayacucho",
    "Obelisco Travel",
  ],
  alternates: { canonical: "/tours" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/tours",
    siteName: siteConfig.name,
    title: "Tours en Ayacucho | Tours Baratos y Confiables | Obelisco Travel",
    description:
      "Descubre tours en Ayacucho y su provincia con guías certificados, precios por persona y reserva por WhatsApp.",
    images: [{ url: siteConfig.image, width: 1200, height: 630, alt: "Tours en Ayacucho | Obelisco Travel" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tours en Ayacucho | Obelisco Travel",
    description: "Tours baratos y confiables en Ayacucho y su provincia. Guías certificados y precios claros.",
    images: [siteConfig.image],
  },
}

const highlights = [
  {
    icon: BadgeCheck,
    title: "Tours en la ciudad de Ayacucho",
    description: "City Tour, tour nocturno Intiwarkuna y los tesoros del centro histórico.",
  },
  {
    icon: ArrowRight,
    title: "Tours en la provincia de Ayacucho",
    description: "Quinua, Vilcashuamán, Huanta, Sarhua y Cangallo con guías locales.",
  },
  {
    icon: ShieldCheck,
    title: "Tours privados a medida",
    description: "Itinerarios exclusivos para familias y grupos, con horarios y ritmo propios.",
  },
]

const reasons = [
  {
    icon: Wallet,
    title: "Tours baratos en Ayacucho, sin sorpresas",
    description:
      "Publicamos el precio por persona de cada experiencia, desde S/ 35 en el City Tour Ayacucho. Todos incluyen guía oficial, movilidad turística y entradas. Si viajas en grupo, consulta una tarifa especial.",
  },
  {
    icon: ShieldCheck,
    title: "Tours confiables en Ayacucho",
    description:
      "Somos una agencia local con Master Guides certificados, protocolos de seguridad y atención personalizada antes, durante y después del tour. El precio que ves es el precio que pagas.",
  },
]

export default function ToursPage() {
  return (
    <>
      <JsonLd schema={toursPageSchema(faqs)} />

      {/* Hero */}
      <PageBanner pageKey="tours" backgroundImage="https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1920&q=80">
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-14 text-base font-bold shadow-lg transition-transform hover:scale-105" asChild>
            <a href={whatsappUrl("Hola, quiero reservar un tour en Ayacucho")} target="_blank" rel="noopener noreferrer">
              Reservar ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-xl border-white bg-transparent text-white hover:bg-white/10 px-8 h-14 text-base font-bold transition-transform hover:scale-105" asChild>
            <Link href="/contacto">Consultar disponibilidad</Link>
          </Button>
        </div>
      </PageBanner>

      {/* Intro: búsquedas principales */}
      <section className="border-b border-border/50 bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Agencia de tours en Ayacucho</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Tours en Ayacucho y en toda la provincia
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              ¿Buscas tours Ayacucho? Organizamos recorridos por la ciudad y la provincia de Ayacucho:
              ruinas Wari e incas, cascadas, volcanes, aguas termales y aventura en los Andes. Aquí
              puedes comparar precio, duración y qué incluye cada experiencia antes de reservar.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-4xl text-center text-sm leading-relaxed text-muted-foreground">
            Empieza por los tours más buscados:{" "}
            <Link className="font-semibold text-primary hover:underline" href="/tours/city-tour-ayacucho">City Tour Ayacucho</Link>, {" "}
            <Link className="font-semibold text-primary hover:underline" href="/tours/wari-quinua-pampa">Cultura Wari y Quinua</Link>, {" "}
            <Link className="font-semibold text-primary hover:underline" href="/tours/vilcashuaman">Vilcashuamán</Link> y {" "}
            <Link className="font-semibold text-primary hover:underline" href="/tours/aguas-turquesas-millpu">Cascadas de Millpu</Link>.
          </p>
        </div>
      </section>

      {/* Tours grid */}
      <section className="py-20 lg:py-28 bg-muted/20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              Nuestros tours disponibles en Ayacucho
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Explora todos los tours en Ayacucho por categoría. Todos incluyen guía, movilidad y
              entradas, con precios transparentes por persona.
            </p>
          </div>

          <TourList />
        </div>
      </section>

      {/* Precios y confianza */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Tours baratos y confiables en Ayacucho
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Un buen tour no tiene por qué ser caro: lo que importa es saber exactamente qué estás
              contratando y quién te acompaña.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reasons.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-border bg-muted/20 p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ visible y marcada con JSON-LD */}
      <section className="py-20 bg-muted/20">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Preguntas frecuentes sobre tours en Ayacucho
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Todo lo que necesitas saber antes de elegir tu tour en Ayacucho y su provincia.
            </p>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-border bg-card p-5 transition-colors open:border-primary/40">
                <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
                  {question}
                </summary>
                <p className="mt-4 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Diseñamos itinerarios a medida. Cuéntanos tu idea y construimos la aventura perfecta para ti.
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10" asChild>
            <Link href="/contacto">Diseña tu tour personalizado</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
