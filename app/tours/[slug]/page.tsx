import type { Metadata } from "next"
import { tours } from "@/lib/data/tours"
import { TourDetailClient } from "@/components/tours/tour-detail-client"
import { JsonLd } from "@/components/seo/json-ld"
import { tourDetailSchema } from "@/lib/seo/schema"
import { siteConfig } from "@/lib/seo/site"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params
  const tour = tours.find((t) => t.slug === resolvedParams.slug)
  if (!tour) return {}
  const tr = tour.translations.es
  const title = `${tr.name} | Tour en Ayacucho | ${siteConfig.name}`
  const description = `${tr.description} Precio desde S/ ${tour.price.toFixed(2)} por persona. Reserva por WhatsApp con ${siteConfig.name}.`

  return {
    title,
    description,
    keywords: [tr.name, "tours Ayacucho", "tours en Ayacucho", "turismo Ayacucho", siteConfig.name],
    alternates: { canonical: `/tours/${tour.slug}` },
    openGraph: {
      type: "website",
      locale: "es_PE",
      url: `/tours/${tour.slug}`,
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: tour.image, width: 1200, height: 630, alt: tr.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [tour.image],
    },
  }
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const tour = tours.find((t) => t.slug === resolvedParams.slug)
  if (!tour) notFound()
  return (
    <>
      <JsonLd schema={tourDetailSchema(tour)} />
      <TourDetailClient tour={tour} />
    </>
  )
}
