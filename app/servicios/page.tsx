import Link from "next/link"
import { ArrowRight, Car, Map, Building2, Gem, Route } from "lucide-react"
import { PageBanner } from "@/components/ui/page-banner"
import { ScrollAnimation } from "@/components/ui/scroll-animation"

export const metadata = {
  title: "Servicios de Turismo | Obelisco Travel – Transporte, Tours y Hoteles en Ayacucho",
  description:
    "Servicios integrales de turismo en Ayacucho: transporte privado, tours guiados, reservas de alojamiento, experiencias privadas e itinerarios personalizados.",
}

const services = [
  {
    icon: Car,
    title: "Transporte Turístico",
    description:
      "Vehículos modernos y cómodos para traslados en Ayacucho y sus rutas. Conductores profesionales que conocen cada camino de la provincia.",
    href: "/servicios/transporte",
    cta: "Ver transporte",
  },
  {
    icon: Map,
    title: "Tours Guiados",
    description:
      "Recorridos por los sitios arqueológicos, cascadas y paisajes de Ayacucho con guías oficiales certificados que comparten la historia real del territorio.",
    href: "/tours",
    cta: "Ver tours",
  },
  {
    icon: Building2,
    title: "Reservas de Alojamiento",
    description:
      "Hoteles, lodges y hospedajes seleccionados en Ayacucho y en las rutas de aventura. Te ayudamos a elegir según tu estilo y presupuesto.",
    href: "/hoteles",
    cta: "Ver hospedajes",
  },
  {
    icon: Gem,
    title: "Experiencias Privadas",
    description:
      "Itinerarios exclusivos diseñados a tu medida: ritmo propio, espacios privados y atención dedicada de un guía experto durante todo el viaje.",
    href: "/experiencias",
    cta: "Descubrir experiencias",
  },
  {
    icon: Route,
    title: "Itinerarios Personalizados",
    description:
      "Organizamos tu viaje completo desde cero: fechas, rutas, alojamiento y actividades según tus intereses, grupo y presupuesto.",
    href: "/contacto",
    cta: "Solicitar cotización",
  },
]

export default function ServiciosPage() {
  return (
    <>
      <PageBanner
        pageKey="servicios"
        backgroundImage="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1920&q=80"
        className="h-[35vh] min-h-[280px]"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-16">
          <ScrollAnimation className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Nuestros servicios de turismo
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Soluciones integrales para tu viaje a Ayacucho. Cada servicio está
              diseñado para que solo te preocupes de vivir la experiencia.
            </p>
          </ScrollAnimation>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, description, href, cta }, index) => (
              <ScrollAnimation
                key={title}
                delay={0.06 * index}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <Link
                  href={href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </ScrollAnimation>
            ))}

            {/* Guides card */}
            <ScrollAnimation
              delay={0.36}
              className="group flex flex-col rounded-2xl border border-primary/25 bg-primary/5 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Map className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Guías Turísticos</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                Conoce a los guías que te acompañarán: profesionales locales,
                certificados y apasionados por su tierra.
              </p>
              <Link
                href="/guias"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Conocer guías
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </ScrollAnimation>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Solicitar información
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tours"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Ver tours disponibles
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
