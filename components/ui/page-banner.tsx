"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/store/lang";
import { t } from "@/lib/i18n/translations";
import { motion } from "framer-motion";

type PageBannerKey =
  | "nosotros"
  | "servicios"
  | "paquetes"
  | "tours"
  | "contacto"
  | "hoteles"
  | "vuelos"
  | "destinos";

interface PageBannerProps {
  pageKey: PageBannerKey;
  backgroundImage: string;
  className?: string;
  showText?: boolean;
  children?: ReactNode;
}

export function PageBanner({
  pageKey,
  backgroundImage,
  className = "h-[40vh] min-h-[300px]",
  showText = true,
  children,
}: PageBannerProps) {
  const { locale } = useLang();
  const banner = t(locale).banners[pageKey];

  return (
    <section className={`relative flex items-center overflow-hidden ${className}`}>
      <motion.div
        initial={{ scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 text-left text-white sm:px-6 lg:px-8">
        {showText && (
          <div className="max-w-3xl">
            {"badge" in banner && banner.badge && (
              <motion.span
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25, delay: 0 }}
                className="mb-3 inline-block rounded-full bg-primary/90 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-foreground"
              >
                {banner.badge}
              </motion.span>
            )}

            {banner.title && (
              <motion.h1
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.04 }}
                className="mb-2 text-3xl font-normal tracking-wide drop-shadow-md md:text-4xl lg:text-5xl"
              >
                {banner.title}
              </motion.h1>
            )}

            {banner.subtitle && (
              <motion.p
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.08 }}
                className="max-w-2xl text-base leading-relaxed text-white/90 drop-shadow md:text-lg"
              >
                {banner.subtitle}
              </motion.p>
            )}

            {children && (
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.12 }}
                className="mt-6"
              >
                {children}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
