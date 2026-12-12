import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Destinos en Ayacucho | Obelisco Travel",
  description:
    "Explora los destinos de Ayacucho: cascadas, abismos, aguas termales, sitios históricos Wari y city tours. Tours privados con guías locales.",
}

export default function DestinosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
