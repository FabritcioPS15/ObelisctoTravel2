import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Vuelos a Ayacucho | Obelisco Travel",
  description:
    "Busca y reserva vuelos hacia Ayacucho, Perú. Conecta con Lima y otras ciudades del país. Asistencia de tu agencia de viajes local.",
  alternates: { canonical: "/vuelos" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/vuelos",
    siteName: "Obelisco Travel",
    title: "Vuelos a Ayacucho | Obelisco Travel",
    description:
      "Busca y reserva vuelos hacia Ayacucho, Perú con asistencia de tu agencia local.",
  },
}

export default function VuelosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
