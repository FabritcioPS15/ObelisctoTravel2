"use client";

import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle, Compass, ShieldCheck, MapPin, Clock } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useLang, type Locale } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"

const heroExtras: Record<
  Locale,
  {
    badge: string
    exploreTours: string
    highlights: { icon: typeof Compass; text: string }[]
  }
> = {
  es: {
    badge: "Ayacucho, Perú • Agencia de Viajes Autorizada",
    exploreTours: "Ver catálogo de tours",
    highlights: [
      { icon: Compass, text: "21+ Tours en Ayacucho" },
      { icon: MapPin, text: "Paquetes con Hotel y Traslados" },
      { icon: ShieldCheck, text: "Guías Oficiales Certificados" },
      { icon: Clock, text: "Atención 8:00 a.m. – 8:30 p.m." },
    ],
  },
  en: {
    badge: "Ayacucho, Peru • Authorized Travel Agency",
    exploreTours: "Explore tour catalog",
    highlights: [
      { icon: Compass, text: "21+ Tours in Ayacucho" },
      { icon: MapPin, text: "Hotel & Transfer Packages" },
      { icon: ShieldCheck, text: "Certified Official Guides" },
      { icon: Clock, text: "Support 8:00 a.m. – 8:30 p.m." },
    ],
  },
  pt: {
    badge: "Ayacucho, Peru • Agência de Viagens Autorizada",
    exploreTours: "Ver catálogo de tours",
    highlights: [
      { icon: Compass, text: "21+ Tours em Ayacucho" },
      { icon: MapPin, text: "Pacotes com Hotel e Traslados" },
      { icon: ShieldCheck, text: "Guias Oficiais Certificados" },
      { icon: Clock, text: "Atendimento 8:00 – 20:30" },
    ],
  },
}

export function HeroSection() {
  const { locale } = useLang();
  const translations = t(locale).homeHero;
  const extras = heroExtras[locale];

  return (
    <section className="relative min-h-[86vh] flex items-center overflow-hidden bg-primary">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/HeroImage.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </motion.div>

      {/* Decorative climber image overlay positioned on the right */}
      <div
        className="absolute right-0 top-0 h-full w-[38%] bg-cover bg-right hidden lg:block opacity-90"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&q=80')",
          maskImage: "linear-gradient(to left, black 45%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to left, black 45%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-20 lg:px-8">
        <div className="max-w-3xl text-white">
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/95 mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-secondary" />
            {extras.badge}
          </motion.div>

          <motion.h1
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.04 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-normal leading-[0.98] tracking-wide text-balance drop-shadow-sm"
          >
            {translations.title}
          </motion.h1>

          <motion.p
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.08 }}
            className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl font-light text-white/90 leading-relaxed"
          >
            {translations.subtitle}
          </motion.p>

          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.12 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              size="lg"
              className="rounded-xl bg-secondary text-white hover:bg-secondary/90 px-8 h-13 text-base font-medium shadow-lg shadow-black/20 transition-all hover:scale-[1.02]"
              asChild
            >
              <Link href="/tours">
                {extras.exploreTours}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-xl border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:text-white px-7 h-13 text-base font-medium transition-all"
              asChild
            >
              <Link href="/paquetes">
                {translations.planButton}
              </Link>
            </Button>

            <Button
              size="lg"
              variant="ghost"
              className="rounded-xl text-white/90 hover:bg-white/10 hover:text-white px-5 h-13 text-base font-normal"
              asChild
            >
              <a
                href="https://wa.me/51983076161"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4 text-[#25D366]" />
                {translations.whatsappButton}
              </a>
            </Button>
          </motion.div>

          {/* Trust / Highlights bar */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.16 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 border-t border-white/15"
          >
            {extras.highlights.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2.5 rounded-xl bg-black/25 backdrop-blur-sm border border-white/10 px-3.5 py-2.5 text-xs sm:text-sm font-normal text-white/90"
              >
                <Icon className="h-4 w-4 text-secondary shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
