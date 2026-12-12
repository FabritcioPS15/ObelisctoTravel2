"use client";

import { ArrowRight, MessageCircle, Compass, ShieldCheck, MapPin } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { FaWhatsapp } from "react-icons/fa"
import { whatsappUrl } from "@/lib/seo/site"

interface HeroVariantProps {
  variant: 'tours' | 'hotels' | 'packages' | 'contact';
}

export function HeroSection({ variant = 'tours' }: HeroVariantProps) {
  // Variants configuration with images
  const variants: Record<string, { title: string; subtitle: string; image: string; icon?: React.ReactNode }> = {
    tours: {
      title: "Tours en Ayacucho",
      subtitle: "Explora ruinas Wari, cascadas de Millpu y el centro histórico con guías certificados.",
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1920&q=80",
      icon: <Compass className="h-6 w-6 text-primary" />,
    },
    hotels: {
      title: "Hoteles en Ayacucho",
      subtitle: "Descubre los mejores alojamientos con vistas a los Andes y comodidades modernas.",
      image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=1920&q=80",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    },
    packages: {
      title: "Paquetes Todo Incluido",
      subtitle: "Combinamos tours, alojamiento y transporte para una experiencia completa.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80",
      icon: <MapPin className="h-6 w-6 text-primary" />,
    },
    contact: {
      title: "Contáctanos Hoy",
      subtitle: "Diseñamos itinerarios personalizados según tus necesidades y presupuesto.",
      image: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=1920&q=80",
      icon: <MessageCircle className="h-6 w-6 text-primary" />,
    },
  };

  const current = variants[variant] || variants.tours;

  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-primary sm:min-h-[70vh] lg:min-h-[78vh]">
      {/* Background Image */}
      <motion.div
        key={current.image}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${current.image}')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/20 to-transparent"
          style={{ backgroundSize: "250% 100%" }}
          animate={{ backgroundPosition: ["120% 0", "-120% 0"] }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        />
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
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div key={variant} className="max-w-3xl text-white">
          {current.icon && (
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="mb-5"
            >
              {current.icon}
            </motion.div>
          )}

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-4xl font-normal leading-[1.05] tracking-wide text-balance text-transparent drop-shadow-sm sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {current.title}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-5 max-w-xl text-base font-light leading-relaxed text-white/90 sm:text-lg lg:text-xl"
          >
            {current.subtitle}
          </motion.p>

          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3"
          >
            <Link
              href="/tours"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-white transition-all hover:bg-secondary/90"
            >
              Ver Tours
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
              WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Carousel Hero Component
export function CarouselHero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 4);
    }, 6000); // Change every 6 seconds
    
    return () => clearInterval(interval);
  }, []);

  const variants: Array<{ title: string; subtitle: string; image: string; icon?: React.ReactNode }> = [
    {
      title: "Tours en Ayacucho",
      subtitle: "Explora ruinas Wari, cascadas de Millpu y el centro histórico con guías certificados.",
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1920&q=80",
      icon: <Compass className="h-6 w-6 text-primary" />,
    },
    {
      title: "Hoteles en Ayacucho",
      subtitle: "Descubre los mejores alojamientos con vistas a los Andes y comodidades modernas.",
      image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=1920&q=80",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    },
    {
      title: "Paquetes Todo Incluido",
      subtitle: "Combinamos tours, alojamiento y transporte para una experiencia completa.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80",
      icon: <MapPin className="h-6 w-6 text-primary" />,
    },
    {
      title: "Contáctanos Hoy",
      subtitle: "Diseñamos itinerarios personalizados según tus necesidades y presupuesto.",
      image: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=1920&q=80",
      icon: <MessageCircle className="h-6 w-6 text-primary" />,
    },
  ];

  const currentVariant = variants[currentIndex];

  return (
    <div className="relative">
      {/* Main Hero */}
      <HeroSection variant={currentVariant.title.toLowerCase().replace(' ', '-') as HeroVariantProps['variant']} />

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
        {variants.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + variants.length) % variants.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/50 p-3 text-white hover:bg-black/70 transition-all hidden lg:block"
      >
        <ArrowRight className="h-5 w-5 rotate-180" />
      </button>

      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % variants.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/50 p-3 text-white hover:bg-black/70 transition-all hidden lg:block"
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}
