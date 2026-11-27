import { tours, type Tour } from "@/lib/data/tours"
import { absoluteUrl, siteConfig, socialLinks } from "@/lib/seo/site"

export const organizationId = `${siteConfig.url}/#organization`

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": organizationId,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image: absoluteUrl(siteConfig.image),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.country,
  },
  areaServed: [
    { "@type": "City", name: "Ayacucho" },
    { "@type": "AdministrativeArea", name: "Provincia de Ayacucho" },
    { "@type": "Country", name: "Perú" },
  ],
  knowsAbout: [
    "Tours en Ayacucho",
    "Tours privados",
    "Turismo cultural Wari",
    "Trekking y aventura en los Andes",
  ],
  ...(socialLinks.length > 0
    ? { sameAs: socialLinks.map((social) => social.url) }
    : {}),
}

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  inLanguage: "es-PE",
  publisher: { "@id": organizationId },
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function toursListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Tours en Ayacucho y su provincia",
    description:
      "Tours en Ayacucho con precios por persona, guía oficial, movilidad turística y entradas incluidas.",
    url: absoluteUrl("/tours"),
    numberOfItems: tours.length,
    itemListElement: tours.map((tour, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/tours/${tour.slug}`),
      item: tourOfferSchema(tour),
    })),
  }
}

export function tourOfferSchema(tour: Tour) {
  const tr = tour.translations.es
  const url = absoluteUrl(`/tours/${tour.slug}`)

  return {
    "@type": "Tour",
    "@id": `${url}#tour`,
    name: tr.name,
    description: tr.longDescription,
    url,
    image: tour.images?.length ? tour.images : [tour.image],
    areaServed: { "@type": "City", name: "Ayacucho" },
    provider: { "@id": organizationId },
    includes: tr.includes.join(", "),
    offers: {
      "@type": "Offer",
      price: tour.price,
      priceCurrency: "PEN",
      availability: "https://schema.org/InStock",
      url,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: tour.price,
        priceCurrency: "PEN",
        unitText: "persona",
      },
      seller: { "@id": organizationId },
    },
  }
}

export function tourDetailSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      tourOfferSchema(tour),
      breadcrumbSchema([
        { name: "Inicio", url: absoluteUrl("/") },
        { name: "Tours", url: absoluteUrl("/tours") },
        { name: tour.translations.es.name, url: absoluteUrl(`/tours/${tour.slug}`) },
      ]),
    ],
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteConfig.url}/tours#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }
}

export function toursPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.url}/tours#webpage`,
        url: absoluteUrl("/tours"),
        name: "Tours en Ayacucho y su provincia | Obelisco Travel",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": organizationId },
        inLanguage: "es-PE",
      },
      toursListSchema(),
      faqSchema(faqs),
      breadcrumbSchema([
        { name: "Inicio", url: absoluteUrl("/") },
        { name: "Tours", url: absoluteUrl("/tours") },
      ]),
    ],
  }
}
