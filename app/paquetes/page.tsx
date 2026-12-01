import { ArrowRight, Star, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageBanner } from "@/components/ui/page-banner"

export const metadata = {
  title: "Paquetes Turísticos Ayacucho | Obelisco Travel – Todo Incluido",
  description:
    "Descubre nuestros paquetes turísticos en Ayacucho. Combinamos tours, hoteles y transporte para una experiencia completa.",
}

const packages = [
  {
    name: "City Tour + Hotel",
    price: "S/ 120",
    duration: "1 día",
    description: "Explora el centro histórico de Ayacucho con guía oficial e incluye alojamiento en hotel cómodo.",
    features: ["City Tour completo", "Hotel 3 estrellas", "Desayuno incluido", "Transporte privado"],
  },
  {
    name: "Wari + Quinua Experience",
    price: "S/ 180",
    duration: "2 días",
    description: "Vive la cultura Wari y visita el sitio arqueológico de Quinua con guía especializado.",
    features: ["Ruinas Wari", "Quinua", "Almuerzo tradicional", "Alojamiento incluido"],
  },
  {
    name: "Aventura Millpu",
    price: "S/ 150",
    duration: "1 día",
    description: "Descubre las cascadas de Millpu y el volcán Nevado con guía experto en seguridad.",
    features: ["Cascadas Millpu", "Nevado", "Equipo de seguridad", "Fotografía profesional"],
  },
]

export default function PaquetesPage() {
  return (
    <>
      <PageBanner pageKey="paquetes" backgroundImage="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80" className="h-[35vh] min-h-[280px]" />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-16">
          {/* Hero */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Paquetes Turísticos en Ayacucho
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Combinamos lo mejor de Ayacucho en paquetes todo incluido. Tours, alojamiento y transporte coordinados para tu comodidad.
            </p>
          </div>

          {/* Packages Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {packages.map((pkg) => (
              <div key={pkg.name} className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Header */}
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground">{pkg.name}</h3>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {pkg.duration}
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-primary">{pkg.price}</span>
                  <span className="text-sm text-muted-foreground">/ persona</span>
                </div>

                {/* Description */}
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{pkg.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11" asChild>
                  <a href="/contacto">Reservar ahora</a>
                </Button>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center rounded-xl border border-border bg-muted/30 p-8">
            <h2 className="text-xl font-bold text-foreground mb-3">¿No encuentras el paquete ideal?</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Diseñamos paquetes personalizados según tus necesidades y presupuesto.
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 h-12 text-base font-bold shadow-lg" asChild>
              <a href="/contacto">Crea tu paquete personalizado</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}