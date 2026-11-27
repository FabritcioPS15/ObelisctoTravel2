"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Users, Globe, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { useLang, type Locale } from "@/lib/store/lang";
import { t } from "@/lib/i18n/translations";

const sectionLabel: Record<Locale, { eyebrow: string; viewPackages: string; moreAbout: string }> = {
  es: {
    eyebrow: "Quiénes Somos • Obelisco Travel S.A.C.",
    viewPackages: "Ver paquetes",
    moreAbout: "Conocer más",
  },
  en: {
    eyebrow: "About Us • Obelisco Travel S.A.C.",
    viewPackages: "View packages",
    moreAbout: "Learn more",
  },
  pt: {
    eyebrow: "Quem Somos • Obelisco Travel S.A.C.",
    viewPackages: "Ver pacotes",
    moreAbout: "Saiba mais",
  },
};

export function AboutSection() {
  const { locale } = useLang();
  const { nosotros } = t(locale);
  const label = sectionLabel[locale];

  const values = [
    { icon: Heart, title: nosotros.values.passion.title, description: nosotros.values.passion.desc },
    { icon: ShieldCheck, title: nosotros.values.security.title, description: nosotros.values.security.desc },
    { icon: Users, title: nosotros.values.guides.title, description: nosotros.values.guides.desc },
    { icon: Globe, title: nosotros.values.sustainability.title, description: nosotros.values.sustainability.desc },
  ];

  const stats = [
    { value: "10+", label: nosotros.stats.exp },
    { value: "500+", label: nosotros.stats.travelers },
    { value: "21+", label: nosotros.stats.tours },
    { value: "100%", label: nosotros.stats.private },
  ];

  return (
    <section id="quienes-somos" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Column - Story, Values & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
              {label.eyebrow}
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.02] text-foreground text-balance">
              {nosotros.heroTitle}
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-light text-muted-foreground leading-relaxed">
              <p>{nosotros.heroP1}</p>
              <p>{nosotros.heroP2}</p>
            </div>

            {/* 4 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-border/70 bg-card p-4 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-normal text-foreground leading-tight mb-1">
                      {v.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-muted-foreground leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Conversion CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button size="lg" className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-7 font-medium" asChild>
                <Link href="/tours">
                  {nosotros.btnTours}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl border-primary/30 px-7 font-medium" asChild>
                <Link href="/paquetes">{label.viewPackages}</Link>
              </Button>
              <Link
                href="/nosotros"
                className="px-3 py-2 text-sm font-medium text-primary hover:underline"
              >
                {label.moreAbout} →
              </Link>
            </div>
          </div>

          {/* Right Column - Image + Trust Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative h-80 sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border border-border/50">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1522163182402-834f871fd851?w=900&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-primary p-5 text-primary-foreground shadow-lg">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-white/10 p-4 text-center">
                  <div className="text-3xl sm:text-4xl font-normal tracking-wide text-secondary">
                    <AnimatedCounter value={s.value} />
                  </div>
                  <div className="mt-1 text-xs font-light text-white/85">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
