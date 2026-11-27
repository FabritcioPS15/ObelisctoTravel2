"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Compass,
  Package as PackageIcon,
  MapPin,
  Plane,
  Car,
  Map as MapIcon,
  Building,
  ArrowRight,
  Facebook,
  Instagram,
  Youtube,
  Phone,
  Users,
  Mail,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useLang, type Locale } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"
import { siteConfig } from "@/lib/seo/site"
import { packages } from "@/lib/data/packages"
import { tours, tourCategories, type TourCategory } from "@/lib/data/tours"
import { HeaderSearch } from "@/components/layout/header-search"

const languages: { code: Locale; label: string }[] = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
]

interface SubmenuItem {
  name: string
  href: string
  description: string
  badge?: string
  icon: LucideIcon
}

interface NavItem {
  name: string
  href: string
  icon: LucideIcon
  megaMenu?: boolean
  isToursMega?: boolean
  megaImage?: string
  megaDesc?: string
  megaCta?: string
  submenu?: SubmenuItem[]
}

export function Header() {
  const { locale, setLocale } = useLang()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
  const [activeTourCat, setActiveTourCat] = useState<TourCategory>(tourCategories[0].id)
  const [langOpen, setLangOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const tr = t(locale)

  const headerSocials = [
    {
      name: "Instagram",
      url: siteConfig.social.instagram || "https://www.instagram.com",
      icon: Instagram,
    },
    {
      name: "Facebook",
      url: siteConfig.social.facebook || "https://www.facebook.com",
      icon: Facebook,
    },
    {
      name: "YouTube",
      url: siteConfig.social.youtube || "https://www.youtube.com",
      icon: Youtube,
    },
  ]

  const packageSubmenu: SubmenuItem[] = packages.map((pkg) => ({
    name: pkg.translations[locale].name,
    href: `/paquetes/${pkg.slug}`,
    description: pkg.translations[locale].duration,
    badge: `S/ ${pkg.price}`,
    icon: PackageIcon,
  }))

  const tourSubmenu: SubmenuItem[] = tours.map((tour) => ({
    name: tour.translations[locale].name,
    href: `/tours/${tour.slug}`,
    description: tour.translations[locale].duration,
    badge: `S/ ${tour.price}`,
    icon: MapPin,
  }))

  // Main navigation with icons & megamenus (without "Inicio" — logo links to "/")
  const navigation: NavItem[] = [
    {
      name: tr.nav.services,
      href: "/servicios",
      icon: Compass,
      megaMenu: true,
      megaImage:
        "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80",
      megaDesc:
        locale === "en"
          ? "Discover all our specialized options."
          : locale === "pt"
            ? "Descubra todas as nossas opções."
            : "Descubre todas nuestras opciones especializadas.",
      megaCta: locale === "en" ? "View all" : "Ver todos",
      submenu: [
        {
          name: tr.transporte?.heroBadge || "Transporte",
          href: "/servicios/transporte",
          description:
            locale === "en"
              ? "Private and group transfers."
              : locale === "pt"
                ? "Translados privados."
                : "Traslados privados y grupales.",
          icon: Car,
        },
        {
          name: tr.nav.tours,
          href: "/tours",
          description:
            locale === "en"
              ? "Explore our guided excursions."
              : locale === "pt"
                ? "Explore nossas excursões."
                : "Explora nuestras excursiones.",
          icon: MapIcon,
        },
        {
          name: locale === "en" ? "Hotels" : locale === "pt" ? "Hotéis" : "Hoteles",
          href: "/hoteles",
          description:
            locale === "en"
              ? "Comfortable stays."
              : locale === "pt"
                ? "Estadias confortáveis."
                : "Estancias cómodas y seguras.",
          icon: Building,
        },
      ],
    },
    {
      name: tr.nav.packages,
      href: "/paquetes",
      icon: PackageIcon,
      megaMenu: true,
      megaImage:
        "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
      megaDesc:
        locale === "en"
          ? "Hotel + transfers + guided tours in Ayacucho."
          : locale === "pt"
            ? "Hotel + traslados + passeios guiados em Ayacucho."
            : "Hotel + traslados + tours guiados todo incluido en Ayacucho.",
      megaCta: locale === "en" ? "View all packages" : locale === "pt" ? "Ver pacotes" : "Ver paquetes",
      submenu: packageSubmenu,
    },
    {
      name: tr.nav.tours,
      href: "/tours",
      icon: MapPin,
      megaMenu: true,
      isToursMega: true,
      megaImage:
        "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=800&q=80",
      megaDesc:
        locale === "en"
          ? "21+ guided tours across 7 categories."
          : locale === "pt"
            ? "21+ passeios guiados em 7 categorias."
            : "Más de 21 tours en Ayacucho por categoría.",
      megaCta: locale === "en" ? "View all tours" : locale === "pt" ? "Ver tours" : "Ver todos los tours",
      submenu: tourSubmenu,
    },
    { name: tr.nav.flights, href: "/vuelos", icon: Plane },
  ]

  const currentLang = languages.find((l) => l.code === locale)!

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Top Utility Bar: Quiénes somos, Contáctenos & Redes sociales */}
      <div
        className={`bg-primary text-white/90 transition-all duration-300 overflow-hidden ${
          scrolled ? "h-0 opacity-0 border-none" : "h-9 opacity-100 border-b border-white/10"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 lg:px-8 text-xs font-light">
          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              href="/nosotros"
              className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors"
            >
              <Users className="h-3.5 w-3.5 text-secondary" />
              <span>{tr.nav.about}</span>
            </Link>
            <span className="text-white/25">|</span>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-secondary" />
              <span>{tr.nav.contact}</span>
            </Link>
            <span className="hidden md:inline text-white/25">|</span>
            <a
              href="https://wa.me/51983076161"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-white/80 hover:text-secondary transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-secondary" />
              +51 983 076 161
            </a>
          </div>

          <div className="flex items-center gap-3.5">
            {headerSocials.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Obelisco Travel en ${name}`}
                title={name}
                className="text-white/80 hover:text-secondary transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar: Logo + Main Sections + Search */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-primary/95 backdrop-blur-md shadow-lg py-1.5 border-b border-white/10 text-white"
            : "bg-background/95 backdrop-blur-sm py-2 border-b border-border/40 text-foreground"
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 lg:px-8 relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <Image
              src="/Logo.png"
              alt="Obelisco Travel"
              width={100}
              height={100}
              priority
              className={`w-auto transition-all duration-300 group-hover:scale-105 ${
                scrolled ? "h-14" : "h-16"
              }`}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex lg:items-center lg:gap-x-6 xl:gap-x-7">
            {navigation.map((item) => {
              const NavIcon = item.icon
              return (
                <div
                  key={item.name}
                  className="relative py-2"
                  onMouseEnter={() => item.submenu && setOpenSubmenu(item.name)}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <Link
                    href={item.href}
                    className={`group relative flex items-center gap-1.5 text-sm font-medium transition-colors ${
                      scrolled
                        ? "text-white/85 hover:text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <NavIcon
                      className={`h-4 w-4 transition-colors ${
                        scrolled
                          ? "text-secondary/90 group-hover:text-secondary"
                          : "text-primary/80 group-hover:text-primary"
                      }`}
                    />
                    {item.name}
                    {item.submenu && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          scrolled ? "group-hover:text-secondary" : "group-hover:text-primary"
                        }`}
                      />
                    )}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-200 ease-out group-hover:w-full ${
                        scrolled ? "bg-secondary" : "bg-primary"
                      }`}
                    />
                  </Link>

                  {/* MegaMenu Dropdown */}
                  <AnimatePresence>
                    {item.submenu && openSubmenu === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 ${
                          item.isToursMega
                            ? "w-[min(92vw,860px)]"
                            : "w-[min(92vw,680px)]"
                        }`}
                      >
                        {item.isToursMega ? (
                          <div className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden flex text-foreground">
                            {/* Left: Categories */}
                            <div className="w-[36%] bg-muted/40 border-r border-border/50 p-3 flex flex-col justify-between">
                              <div className="space-y-1">
                                {tourCategories.map((cat) => {
                                  const isActive = activeTourCat === cat.id
                                  const count = tours.filter((tItem) => tItem.category === cat.id).length
                                  return (
                                    <Link
                                      key={cat.id}
                                      href={`/tours?cat=${cat.id}`}
                                      onMouseEnter={() => setActiveTourCat(cat.id)}
                                      onFocus={() => setActiveTourCat(cat.id)}
                                      onClick={() => setOpenSubmenu(null)}
                                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-all ${
                                        isActive
                                          ? "bg-primary text-primary-foreground font-medium shadow-sm"
                                          : "text-foreground/85 hover:bg-background hover:text-primary"
                                      }`}
                                    >
                                      <span className="truncate">{cat.labels[locale]}</span>
                                      <span
                                        className={`text-xs shrink-0 rounded-full px-2 py-0.5 ${
                                          isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-muted text-muted-foreground"
                                        }`}
                                      >
                                        {count}
                                      </span>
                                    </Link>
                                  )
                                })}
                              </div>
                              <Link
                                href="/tours"
                                onClick={() => setOpenSubmenu(null)}
                                className="mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-primary/25 bg-background px-3 py-2 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                {item.megaCta} ({tours.length})
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>

                            {/* Right: Tours for hovered category */}
                            <div className="w-[64%] p-5">
                              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/50">
                                <h4 className="text-lg text-foreground">
                                  {tourCategories.find((c) => c.id === activeTourCat)?.labels[locale]}
                                </h4>
                                <Link
                                  href={`/tours?cat=${activeTourCat}`}
                                  onClick={() => setOpenSubmenu(null)}
                                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                                >
                                  {locale === "en" ? "See category" : locale === "pt" ? "Ver categoria" : "Ver categoría"}
                                  <ArrowRight className="h-3 w-3" />
                                </Link>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {tours
                                  .filter((tItem) => tItem.category === activeTourCat)
                                  .map((tItem) => {
                                    const tTr = tItem.translations[locale]
                                    return (
                                      <Link
                                        key={tItem.slug}
                                        href={`/tours/${tItem.slug}`}
                                        onClick={() => setOpenSubmenu(null)}
                                        className="group/link flex items-center justify-between gap-3 rounded-xl p-2.5 hover:bg-primary/5 border border-transparent hover:border-border/60 transition-all"
                                      >
                                        <div className="flex items-start gap-2.5 min-w-0">
                                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover/link:bg-primary group-hover/link:text-white transition-colors">
                                            <MapPin className="h-4 w-4" />
                                          </div>
                                          <div className="min-w-0">
                                            <h5 className="text-sm font-medium text-foreground group-hover/link:text-primary transition-colors truncate">
                                              {tTr.name}
                                            </h5>
                                            <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                                              {tTr.duration}
                                            </p>
                                          </div>
                                        </div>
                                        <span className="shrink-0 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                                          S/ {tItem.price}
                                        </span>
                                      </Link>
                                    )
                                  })}
                              </div>
                            </div>
                          </div>
                        ) : (
                        <div className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden flex text-foreground">
                          <div
                            className={`bg-muted relative p-6 flex flex-col justify-end overflow-hidden group/mega ${
                              item.submenu.length > 6 ? "w-1/4" : "w-1/3"
                            }`}
                          >
                            <img
                              src={item.megaImage}
                              alt={item.name}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover/mega:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />
                            <div className="relative z-10">
                              <h4 className="text-white text-xl mb-1">{item.name}</h4>
                              <p className="text-white/80 text-xs mb-3 leading-relaxed">
                                {item.megaDesc}
                              </p>
                              <Link
                                href={item.href}
                                onClick={() => setOpenSubmenu(null)}
                                className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-white transition-colors"
                              >
                                {item.megaCta} <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          </div>
                          <div
                            className={`p-4 grid gap-2 max-h-[70vh] overflow-y-auto ${
                              item.submenu.length > 6
                                ? "w-3/4 grid-cols-3"
                                : item.submenu.length > 4
                                  ? "w-2/3 grid-cols-2"
                                  : "w-2/3 grid-cols-1"
                            }`}
                          >
                            {item.submenu.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setOpenSubmenu(null)}
                                className="group/link flex items-center justify-between gap-3 rounded-xl p-2.5 hover:bg-primary/5 transition-colors"
                              >
                                <div className="flex items-start gap-3 min-w-0">
                                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background shadow-sm border border-border/50 group-hover/link:bg-primary group-hover/link:text-white group-hover/link:border-primary transition-colors text-primary">
                                    <sub.icon className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <h5 className="text-sm font-medium text-foreground group-hover/link:text-primary transition-colors truncate">
                                      {sub.name}
                                    </h5>
                                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                                      {sub.description}
                                    </p>
                                  </div>
                                </div>
                                {sub.badge && (
                                  <span className="shrink-0 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                                    {sub.badge}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Desktop Search & Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <HeaderSearch scrolled={scrolled} />

            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                onBlur={() => setTimeout(() => setLangOpen(false), 200)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shadow-sm transition-all ${
                  scrolled
                    ? "border-white/20 bg-white/10 text-white hover:border-secondary hover:bg-white/15"
                    : "border-border/50 bg-background/50 text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                <Globe className={`h-3.5 w-3.5 ${scrolled ? "text-secondary" : "text-primary"}`} />
                <span className="uppercase tracking-wider">{currentLang.code}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-3 z-50 w-44"
                  >
                    <div className="rounded-2xl border border-border/50 bg-background/95 backdrop-blur-xl shadow-xl p-1.5 text-foreground">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLocale(lang.code)
                            setLangOpen(false)
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                            locale === lang.code
                              ? "bg-primary text-primary-foreground shadow-md"
                              : "text-foreground hover:bg-muted"
                          }`}
                        >
                          <span className="flex-1 text-left">{lang.label}</span>
                          {locale === lang.code && <span className="text-primary-foreground">✓</span>}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/contacto">
              <Button
                className={`rounded-xl px-4 py-2 text-xs xl:text-sm font-medium shadow-md transition-all duration-200 hover:scale-105 ${
                  scrolled
                    ? "bg-secondary text-white hover:bg-secondary/90 shadow-secondary/20"
                    : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/20"
                }`}
              >
                {tr.cta.contactUs}
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className={`lg:hidden relative z-50 inline-flex items-center justify-center rounded-xl p-2.5 transition-colors ${
              scrolled && !mobileMenuOpen
                ? "text-white hover:bg-white/10"
                : "text-foreground hover:bg-muted"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Abrir menú</span>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 right-0 lg:hidden bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-2xl pt-28 pb-6 px-4 text-foreground max-h-[90vh] overflow-y-auto"
          >
            <div className="space-y-2">
              {/* Mobile Search */}
              <div className="px-2 pb-2">
                <HeaderSearch fullWidth onNavigate={() => setMobileMenuOpen(false)} />
              </div>

              {/* Top utility links in mobile */}
              <div className="flex items-center justify-between px-4 pb-3 mb-2 border-b border-border/50 text-sm">
                <div className="flex items-center gap-4">
                  <Link
                    href="/nosotros"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    <Users className="h-4 w-4" />
                    {tr.nav.about}
                  </Link>
                  <span className="text-border">|</span>
                  <Link
                    href="/contacto"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    {tr.nav.contact}
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  {headerSocials.map(({ name, url, icon: Icon }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="text-muted-foreground hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {navigation.map((item) => {
                const NavIcon = item.icon
                return (
                  <div key={item.name} className="rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="flex flex-1 items-center gap-2.5 py-3 px-4 text-base font-medium text-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <NavIcon className="h-4 w-4 text-primary" />
                        {item.name}
                      </Link>
                      {item.submenu && (
                        <button
                          onClick={() => setOpenSubmenu(openSubmenu === item.name ? null : item.name)}
                          className="p-3 hover:bg-primary/5 rounded-lg transition-colors"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              openSubmenu === item.name ? "rotate-180 text-primary" : "text-muted-foreground"
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.submenu && openSubmenu === item.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-muted/20"
                        >
                          <div className="px-6 py-2 space-y-1 border-l-2 border-primary/20 ml-5 my-1 max-h-72 overflow-y-auto">
                            {item.submenu.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                className="flex items-center justify-between gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <span className="flex items-center gap-2">
                                  <sub.icon className="h-4 w-4 text-primary/70" />
                                  {sub.name}
                                </span>
                                {sub.badge && (
                                  <span className="text-xs font-semibold text-primary">
                                    {sub.badge}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}

              {/* Mobile Language Switcher */}
              <div className="mt-6 pt-5 border-t border-border/50">
                <p className="text-xs font-medium uppercase tracking-widest text-primary mb-3 flex items-center gap-2 px-2">
                  <Globe className="h-4 w-4" />
                  {locale === "en" ? "Language" : "Idioma"}
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLocale(lang.code)
                        setMobileMenuOpen(false)
                      }}
                      className={`flex items-center justify-center rounded-xl py-2.5 text-sm font-medium transition-all duration-200 ${
                        locale === lang.code
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-muted/50 text-foreground hover:bg-muted"
                      }`}
                    >
                      {lang.code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <Link href="/contacto" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-xl bg-primary py-5 text-base font-medium text-primary-foreground shadow-lg">
                    {tr.cta.contactUs}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
