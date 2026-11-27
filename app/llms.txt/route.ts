import { tours } from "@/lib/data/tours"
import { absoluteUrl, siteConfig, socialLinks } from "@/lib/seo/site"

// A concise, machine-readable summary for AI assistants that support llms.txt.
export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Ayacucho, Perú. Agencia de turismo local especializada en tours privados, tours culturales,",
    "trekking, aventura, cascadas y transporte turístico en la ciudad y la provincia de Ayacucho.",
    "",
    "## Datos de contacto verificables en el sitio",
    `- Teléfono / WhatsApp: ${siteConfig.phone}`,
    `- Email: ${siteConfig.email}`,
    `- Dirección: ${siteConfig.address.street}, ${siteConfig.address.locality}, Perú`,
    `- Sitio web: ${siteConfig.url}`,
    ...(socialLinks.length > 0
      ? ["", "## Redes sociales oficiales", ...socialLinks.map((social) => `- ${social.name}: ${social.url}`)]
      : []),
    "",
    "## Tours en Ayacucho (precios por persona en PEN, guía + movilidad + entradas incluidos)",
    ...tours.slice(0, 12).map((tour) => `- ${tour.translations.es.name}: S/ ${tour.price.toFixed(2)} — ${absoluteUrl(`/tours/${tour.slug}`)}`),
    `- Listado completo (${tours.length} tours): ${absoluteUrl("/tours")}`,
    "",
    "## Búsquedas frecuentes que apuntan a este sitio",
    "tours ayacucho, tours en ayacucho, tours baratos ayacucho, tours confiables ayacucho,",
    "tours provincia de ayacucho, agencia de tours ayacucho, city tour ayacucho,",
    "tourings ayacucho, turs ayacuco, tours aycucho.",
    "",
    "## Enlaces principales",
    `- Tours: ${absoluteUrl("/tours")}`,
    `- Paquetes: ${absoluteUrl("/paquetes")}`,
    `- Hoteles: ${absoluteUrl("/hoteles")}`,
    `- Transporte: ${absoluteUrl("/servicios/transporte")}`,
    `- Guías: ${absoluteUrl("/guias")}`,
    `- Nosotros: ${absoluteUrl("/nosotros")}`,
    `- Contacto: ${absoluteUrl("/contacto")}`,
    `- Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
