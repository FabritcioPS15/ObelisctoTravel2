import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { PageBanner } from "@/components/ui/page-banner"
import { PackageList } from "@/components/paquetes/package-list"
import { ScrollAnimation } from "@/components/ui/scroll-animation"

export const metadata = {
  title: "Paquetes Turísticos Ayacucho | Obelisco Travel – Todo Incluido",
  description:
    "Paquetes turísticos todo incluido en Ayacucho: hotel, traslados y tours guiados en una sola reserva. Elige tu nivel de hotel y vive la experiencia completa.",
  alternates: { canonical: "/paquetes" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/paquetes",
    siteName: "Obelisco Travel",
    title: "Paquetes Turísticos Ayacucho | Obelisco Travel",
    description:
      "Hotel, traslados y tours guiados en una sola reserva. Paquetes todo incluido en Ayacucho.",
  },
}

export default function PaquetesPage() {
  return (
    <>
      <PageBanner
        pageKey="paquetes"
        backgroundImage="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80"
        className="h-[35vh] min-h-[280px]"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <ScrollAnimation className="mb-12 max-w-3xl">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
              <Sparkles className="h-3.5 w-3.5" />
              Todo incluido
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Paquetes turísticos en Ayacucho
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Combinamos hotel, traslados y tours guiados en una sola reserva.
              Elige tu nivel de alojamiento y vive la experiencia completa sin
              preocuparte por la logística.
            </p>
          </ScrollAnimation>

          <PackageList />

          <ScrollAnimation className="mt-16 rounded-2xl border border-border bg-muted/30 p-8 text-center md:p-10">
            <h2 className="text-xl font-bold text-foreground md:text-2xl">
              ¿No encuentras el paquete ideal?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Diseñamos paquetes personalizados según tus fechas, número de
              viajeros y presupuesto.
            </p>
            <Link
              href="/contacto"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Crear mi paquete personalizado
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollAnimation>
        </div>
      </section>
    </>
  )
}
