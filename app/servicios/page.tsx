import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageBanner } from "@/components/ui/page-banner"

export const metadata = {
  title: "Servicios de Turismo | Obelisco Travel – Transporte, Tours y Hoteles en Ayacucho",
  description:
    "Ofrecemos servicios integrales de turismo en Ayacucho: transporte privado, tours guiados, hoteles y más. Personalizado para tu viaje.",
}

const services = [
  {
    icon: ArrowRight,
    title: "Transporte Privado",
    description: "Vehículos modernos y cómodos para traslados en Ayacucho y alrededores. Conductor profesional y seguro.",
  },
  {
    icon: ArrowRight,
    title: "Tours Guiados",
    description: "Recorridos personalizados por los mejores sitios turísticos de Ayacucho con guías certificados.",
  },
  {
    icon: ArrowRight,
    title: "Reservas de Hoteles",
    description: "Encuentra las mejores opciones de alojamiento en Ayacucho y alrededores. Te ayudamos a elegir.",
  },
]

export default function ServiciosPage() {
  return (
    <>
      <PageBanner pageKey="servicios" backgroundImage="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1920&q=80" className="h-[35vh] min-h-[280px]" />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-24">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Nuestros Servicios de Turismo
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ofrecemos soluciones integrales para tu viaje a Ayacucho. Desde transporte hasta alojamiento, todo coordinado para tu comodidad.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-border bg-muted/20 p-8 hover:border-primary/40 transition-colors">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 text-base font-bold shadow-lg" asChild>
              <a href="/contacto">Solicitar información</a>
            </Button>
            <Button size="lg" variant="outline" className="border-border bg-background text-foreground hover:bg-muted/50 px-8 h-12 text-base font-bold" asChild>
              <a href="/tours">Ver tours disponibles</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}