"use client";

import { useLang } from "@/lib/store/lang";
import { t } from "@/lib/i18n/translations";
import { motion } from "framer-motion";

interface PageBannerProps {
  pageKey: "nosotros" | "servicios" | "paquetes" | "tours" | "contacto" | "hoteles" | "vuelos";
  backgroundImage: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageBanner({ pageKey, backgroundImage, className = "h-[55vh] min-h-[400px]", children }: PageBannerProps) {
  const { locale } = useLang();
  const banner = t(locale).banners[pageKey];

  return (
    <section className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <motion.div
        initial={{ scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>
      <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto mt-16">
        {"badge" in banner && banner.badge && (
          <motion.span
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25, delay: 0 }}
            className="inline-block mb-4 rounded-full bg-primary/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground"
          >
            {banner.badge}
          </motion.span>
        )}
        <motion.h1
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.04 }}
          className="text-5xl md:text-6xl lg:text-7xl font-normal tracking-wide mb-4 drop-shadow-md"
        >
          {banner.title}
        </motion.h1>
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.08 }}
          className="text-lg md:text-xl text-white/90 leading-relaxed drop-shadow"
        >
          {banner.subtitle}
        </motion.p>
        {children && (
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.12 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
