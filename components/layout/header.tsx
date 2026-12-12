"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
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
  Home,
  Instagram,
  Youtube,
  Phone,
  Users,
  Mail,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"
import { FaWhatsapp } from "react-icons/fa"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useLang, type Locale } from "@/lib/store/lang"
import { t } from "@/lib/i18n/translations"
import { siteConfig, whatsappUrl } from "@/lib/seo/site"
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

function FlagIcon({ code, className = "h-3.5 w-5" }: { code: Locale; className?: string }) {
  if (code === "es") {
    // Perú — tribanda vertical rojo-blanco-rojo
    return (
      <svg viewBox="0 0 30 20" className={`${className} rounded-[3px]`} aria-hidden="true">
        <rect width="10" height="20" fill="#D91023" />
        <rect x="10" width="10" height="20" fill="#FFFFFF" />
        <rect x="20" width="10" height="20" fill="#D91023" />
      </svg>
    )
  }
  if (code === "en") {
    // EE.UU. — simplificada
    return (
      <svg viewBox="0 0 30 20" className={`${className} rounded-[3px]`} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            y={i * (20 / 7)}
            width="30"
            height={20 / 14}
            fill={i % 2 === 0 ? "#B22234" : "#FFFFFF"}
          />
        ))}
        <rect width="12" height="10" fill="#3C3B6E" />
      </svg>
    )
  }
  // Brasil
  return (
    <svg viewBox="0 0 30 20" className={`${className} rounded-[3px]`} aria-hidden="true">
      <rect width="30" height="20" fill="#009C3B" />
      <polygon points="15,1 29,10 15,19 1,10" fill="#FFDF00" />
      <circle cx="15" cy="10" r="4.5" fill="#002776" />
    </svg>
  )
}

export function Header() {
  const { locale, setLocale } = useLang()
  const pathname = usePathname()
  const isActive = (href: string) => href !== "/" && pathname.startsWith(href)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
  const [activeTourCat, setActiveTourCat] = useState<TourCategory>(tourCategories[0].id)
  const [langOpen, setLangOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Freeze the collapsed/expanded state while the mobile menu is open
      // so the header (and the absolutely-positioned menu) doesn't jump
      if (mobileMenuOpen) return
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [mobileMenuOpen])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : ""
    document.documentElement.style.overflow = mobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
      document.documentElement.style.overflow = ""
    }
  }, [mobileMenuOpen])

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
      className="font-hero fixed top-0 left-0 right-0 z-50"
    >
      {/* Top Utility Bar: Quiénes somos, Contáctenos & Redes sociales */}
      <div
        className={`bg-primary text-white/90 transition-all duration-300 overflow-hidden ${
          scrolled ? "h-0 opacity-0 border-none" : "h-9 opacity-100 border-b border-white/10"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 font-sans lg:px-8 text-xs font-light">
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
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-white/80 hover:text-secondary transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-secondary" />
              {siteConfig.phone}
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
        className={`relative transition-all duration-300 ${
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
                    className={`group relative flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                      isActive(item.href)
                        ? scrolled
                          ? "text-secondary"
                          : "text-primary"
                        : scrolled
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
                      className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-200 ease-out ${
                        isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                      } ${scrolled ? "bg-secondary" : "bg-primary"}`}
                    />
                  </Link>

                  {/* MegaMenu Dropdown */}
                  <AnimatePresence>
                    {item.submenu && openSubmenu === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute left-1/2 -translate-x-1/2 top-full origin-top pt-2.5 z-50 ${
                          item.isToursMega
                            ? "w-[min(92vw,860px)]"
                            : "w-[min(92vw,680px)]"
                        }`}
                      >
                        {item.isToursMega ? (
                          <div className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-3xl shadow-2xl shadow-black/10 overflow-hidden flex text-foreground">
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
                        <div className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-3xl shadow-2xl shadow-black/10 overflow-hidden flex text-foreground">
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
                <FlagIcon code={currentLang.code} />
                <span className="uppercase tracking-wider">{currentLang.code}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 top-full mt-2.5 z-50 w-44 origin-top"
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
                          <FlagIcon code={lang.code} className="h-3.5 w-5 shrink-0" />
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
                className={`rounded-xl px-4 py-2 text-xs xl:text-sm font-bold shadow-md transition-all duration-200 hover:scale-105 ${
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
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen)
              setOpenSubmenu(null)
            }}
          >
            <span className="sr-only">{mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}</span>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-b border-border/50 bg-background/95 pb-8 pt-3 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="space-y-1 px-4">
                {/* Utility links */}
                <div className="mb-1 flex items-center justify-center gap-4 px-1 py-2">
                  <Link
                    href="/nosotros"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                  >
                    <Users className="h-4 w-4" />
                    {tr.nav.about}
                  </Link>
                  <span className="h-4 w-px bg-border" />
                  <Link
                    href="/contacto"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                  >
                    <Mail className="h-4 w-4" />
                    {tr.nav.contact}
                  </Link>
                </div>

                {/* Mobile Search */}
                <div className="pb-3">
                  <HeaderSearch fullWidth onNavigate={() => setMobileMenuOpen(false)} />
                </div>

                {/* Home */}
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                    pathname === "/"
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  <Home className="h-4 w-4 text-primary" />
                  {tr.nav.home}
                </Link>

                {navigation.map((item) => {
                  const NavIcon = item.icon
                  const isOpen = openSubmenu === item.name
                  return (
                    <div key={item.name} className="rounded-xl">
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex flex-1 items-center gap-2.5 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                            isActive(item.href)
                              ? "bg-primary/10 text-primary"
                              : "text-foreground hover:bg-primary/5 hover:text-primary"
                          }`}
                        >
                          <NavIcon className="h-4 w-4 shrink-0 text-primary" />
                          {item.name}
                        </Link>
                        {item.submenu && (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-label={item.name}
                            onClick={() => setOpenSubmenu(isOpen ? null : item.name)}
                            className="mr-2 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-200 ${
                                isOpen ? "rotate-180 text-primary" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {item.submenu && isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mx-3 mb-2 space-y-1 rounded-2xl bg-muted/30 p-2.5">
                              {item.isToursMega ? (
                                <>
                                  {tourCategories.map((cat) => {
                                    const count = tours.filter(
                                      (tItem) => tItem.category === cat.id
                                    ).length
                                    return (
                                      <Link
                                        key={cat.id}
                                        href={`/tours?cat=${cat.id}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-background hover:text-primary"
                                      >
                                        <span className="truncate">{cat.labels[locale]}</span>
                                        <span className="shrink-0 rounded-full bg-background px-2 py-0.5 text-[11px] font-semibold text-primary">
                                          {count}
                                        </span>
                                      </Link>
                                    )
                                  })}
                                  <Link
                                    href="/tours"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="mt-1 flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                                  >
                                    {item.megaCta} ({tours.length})
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </Link>
                                </>
                              ) : (
                                item.submenu.map((sub) => (
                                  <Link
                                    key={sub.name}
                                    href={sub.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-background"
                                  >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-sm">
                                      <sub.icon className="h-4 w-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate text-sm font-medium text-foreground">
                                        {sub.name}
                                      </p>
                                      <p className="truncate text-xs text-muted-foreground">
                                        {sub.description}
                                      </p>
                                    </div>
                                    {sub.badge && (
                                      <span className="shrink-0 text-xs font-semibold text-primary">
                                        {sub.badge}
                                      </span>
                                    )}
                                  </Link>
                                ))
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}

                {/* Mobile Language Switcher */}
                <div className="mt-3 border-t border-border/50 px-2 pt-4">
                  <p className="mb-2.5 flex items-center gap-2 px-1 text-xs font-medium uppercase tracking-widest text-primary">
                    <Globe className="h-4 w-4" />
                    {locale === "en" ? "Language" : "Idioma"}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLocale(lang.code)
                          setMobileMenuOpen(false)
                        }}
                        className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-medium transition-all duration-200 ${
                          locale === lang.code
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "bg-muted/50 text-foreground hover:bg-muted"
                        }`}
                      >
                        <FlagIcon code={lang.code} className="h-3.5 w-5 shrink-0" />
                        {lang.code.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Social & WhatsApp — bottom of menu */}
                <div className="mt-4 border-t border-border/50 px-2 pb-2 pt-5">
                  <p className="mb-3 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {locale === "en" ? "Connect with us" : locale === "pt" ? "Conecte-se conosco" : "Conéctate con nosotros"}
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#20b858]"
                    >
                      <FaWhatsapp className="h-5 w-5" />
                    </a>
                    {headerSocials.map(({ name, url, icon: Icon }) => (
                      <a
                        key={name}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-all duration-200 hover:scale-105 hover:border-primary hover:text-primary"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
