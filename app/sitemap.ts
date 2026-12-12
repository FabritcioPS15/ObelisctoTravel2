import type { MetadataRoute } from "next"
import { hotels } from "@/lib/data/hotels"
import { packages } from "@/lib/data/packages"
import { tours } from "@/lib/data/tours"
import { absoluteUrl } from "@/lib/seo/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/tours"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/destinos"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/paquetes"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/servicios"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/servicios/transporte"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/hoteles"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/guias"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/experiencias"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/experiencias/aventura"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/vuelos"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/nosotros"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contacto"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ]

  const tourPages: MetadataRoute.Sitemap = tours.map((tour) => ({
    url: absoluteUrl(`/tours/${tour.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const packagePages: MetadataRoute.Sitemap = packages.map((item) => ({
    url: absoluteUrl(`/paquetes/${item.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const hotelPages: MetadataRoute.Sitemap = hotels.map((hotel) => ({
    url: absoluteUrl(`/hoteles/${hotel.id}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  return [...staticPages, ...tourPages, ...packagePages, ...hotelPages]
}
