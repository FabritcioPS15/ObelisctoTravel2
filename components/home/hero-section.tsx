"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { whatsappUrl } from "@/lib/seo/site"

interface HeroSlide {
  eyebrow: string
  title: string
  description: string
  image: string
  href: string
  cta: string
}

// Slides tied to real catalog categories — images come from lib/data/tours.ts
const SLIDES: HeroSlide[] = [
  {
    eyebrow: "Experiencias extraordinarias",
    title: "Hay lugares que se visitan. Y otros que se quedan contigo.",
    description:
      "Descubre Ayacucho a través de experiencias extraordinarias, paisajes inolvidables y viajes diseñados para ti.",
    image:
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1920&q=80",
    href: "/tours",
    cta: "Explorar experiencias",
  },
  {
    eyebrow: "Cultura e historia",
    title: "Donde la historia andina cobra vida",
    description:
      "Recorre las huellas de los Wari en Vilcashuamán, explora Pikimachay y déjate envolver por la cultura viva de los Andes.",
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1920&q=80",
    href: "/tours?cat=historia-cultura",
    cta: "Explorar historia",
  },
  {
    eyebrow: "Aventura y exploración",
    title: "Ríos, cañones y cielos que desafían",
    description:
      "Cañones de Qorihuillca, abismos volcánicos y deportes de aventura para quienes buscan sentir el Perú en cada latido.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    href: "/tours?cat=aventura-naturaleza",
    cta: "Vivir la aventura",
  },
  {
    eyebrow: "Experiencias privadas",
    title: "Viajes diseñados solo para ti",
    description:
      "Itinerarios a medida, transporte privado y guías exclusivos para parejas, familias y grupos que buscan lo extraordinario.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80",
    href: "/paquetes",
    cta: "Ver paquetes",
  },
]

const AUTOPLAY_MS = 7000
const RESUME_MS = 10000

export function CarouselHero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const touchX = useRef<number | null>(null)
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"])

  const slide = SLIDES[index]

  const go = (dir: 1 | -1) =>
    setIndex((prev) => (prev + dir + SLIDES.length) % SLIDES.length)

  // Autoplay — moderado, se pausa al interactuar
  useEffect(() => {
    if (reduceMotion || paused) return
    const timer = setTimeout(() => go(1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [index, paused, reduceMotion])

  useEffect(
    () => () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current)
    },
    []
  )

  const pauseWithResume = () => {
    setPaused(true)
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setPaused(false), RESUME_MS)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX
    pauseWithResume()
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }

  return (
    <section
      ref={sectionRef}
      className="font-hero relative -mt-5 h-[calc(100vh-6.25rem)] min-h-[560px] overflow-hidden bg-primary supports-[height:100svh]:h-[calc(100svh-6.25rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Preload LCP image */}
      <link rel="preload" as="image" href={SLIDES[0].image} fetchPriority="high" />

      {/* Slides — crossfade + ken burns + parallax */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{ y: bgY }}
        >
          <motion.div
            className="absolute inset-0 scale-[1.12] bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${slide.image}')` }}
            animate={
              reduceMotion
                ? undefined
                : { scale: [1.12, 1.22], x: ["0%", "-1.5%"] }
            }
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "mirror",
            }}
          />
          {/* Overlays — densos a la izquierda y abajo para legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content — anclado abajo: composición cinematográfica en todos los tamaños */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1400px] flex-col justify-end px-5 pb-24 pt-32 sm:px-8 lg:px-10 lg:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-white"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-secondary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-secondary">
                {slide.eyebrow}
              </span>
            </div>

            <h1 className="text-balance text-[clamp(2.5rem,6.5vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.01em] text-white">
              {slide.title}
            </h1>

            <p className="mt-5 max-w-xl font-sans text-base font-normal leading-relaxed text-white/85 sm:text-lg lg:text-xl">
              {slide.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={slide.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-sans text-sm font-bold text-white transition-all duration-300 hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/30"
              >
                {slide.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 font-sans text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/20"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                Cotizar mi viaje
              </a>
            </div>

            {/* Indicadores en flujo — nunca quedan tapados por el buscador */}
            <div className="mt-10 flex items-center gap-4">
              <span className="text-[11px] font-bold tracking-[0.25em] text-white/70">
                {String(index + 1).padStart(2, "0")}
                <span className="mx-1 text-white/40">/</span>
                {String(SLIDES.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.image}
                    type="button"
                    onClick={() => {
                      setIndex(i)
                      pauseWithResume()
                    }}
                    aria-label={`Ir a slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      index === i ? "w-8 bg-secondary" : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Flechas — solo desktop */}
      <button
        type="button"
        onClick={() => {
          go(-1)
          pauseWithResume()
        }}
        aria-label="Slide anterior"
        className="absolute left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-black/50 lg:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => {
          go(1)
          pauseWithResume()
        }}
        aria-label="Slide siguiente"
        className="absolute right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-black/50 lg:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  )
}
