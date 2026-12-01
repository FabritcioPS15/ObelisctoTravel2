import { ArrowRight, Mail, Phone, MapPin, Clock } from "lucide-react"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { PageBanner } from "@/components/ui/page-banner"
import { ContactoForm } from "@/components/contacto/contacto-form"
import { siteConfig, whatsappUrl } from "@/lib/seo/site"

export const metadata = {
  title: "Contacto | Obelisco Travel – Reserva Tours y Servicios en Ayacucho",
  description:
    "Contáctanos para reservar tours, hoteles o vuelos. Atendemos consultas por WhatsApp, email o formulario. Respuesta rápida y personalizada.",
}

const contactInfo = [
  { icon: Phone, title: "Teléfono / WhatsApp", value: "+51 987 654 321" },
  { icon: Mail, title: "Email", value: "info@obeliscotravel.pe" },
  { icon: MapPin, title: "Ubicación", value: "Ayacucho, Perú" },
  { icon: Clock, title: "Horario", value: "Lun - Dom: 8am - 8pm" },
]

export default function ContactoPage() {
  return (
    <>
      <PageBanner pageKey="contacto" backgroundImage="https://images.unsplash.com/photo-1568454537842-d933259bb258?w=1920&q=80" className="h-[35vh] min-h-[280px]" />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            {/* Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
                Contáctanos
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Estamos aquí para ayudarte a planear tu viaje. Responde rápido a tus consultas y te ayudamos a elegir el tour, hotel o servicio ideal para ti.
              </p>

              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, title, value }) => (
                  <ScrollAnimation key={title} delay={0.1}>
                    <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{title}</p>
                        <p className="text-base font-medium text-primary mt-1">{value}</p>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-xl border border-border bg-muted/30">
                <h3 className="text-sm font-semibold text-foreground mb-2">¿Prefieres hablar por WhatsApp?</h3>
                <a
                  href={whatsappUrl("Hola, quiero información sobre un tour en Ayacucho")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
                >
                  Escríbenos ahora
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Form */}
            <ContactoForm />
          </div>
        </div>
      </section>
    </>
  )
}