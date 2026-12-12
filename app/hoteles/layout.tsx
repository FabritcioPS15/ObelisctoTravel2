import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Hoteles y Hospedajes en Ayacucho | Obelisco Travel",
  description:
    "Hoteles, lodges y hospedajes seleccionados en Ayacucho y rutas de aventura. Habitaciones cómodas, ubicaciones privilegiadas y reserva directa por WhatsApp.",
  alternates: { canonical: "/hoteles" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/hoteles",
    siteName: "Obelisco Travel",
    title: "Hoteles y Hospedajes en Ayacucho | Obelisco Travel",
    description:
      "Hoteles, lodges y hospedajes seleccionados en Ayacucho y rutas de aventura.",
  },
}

export default function HotelesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
