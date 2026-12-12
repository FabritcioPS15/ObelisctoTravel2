"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MapPin, Mail, CheckCircle2 } from "lucide-react"
import { siteConfig, whatsappUrl } from "@/lib/seo/site"

const destinations = [
  "Ayacucho",
  "Cusco",
  "Valle Sagrado",
  "Ausangate",
  "Choquequirao",
  "Otro destino",
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "")
    const email = String(data.get("email") || "")
    const destination = String(data.get("destination") || "")
    const travelers = String(data.get("travelers") || "")
    const message = String(data.get("message") || "")

    const lines = [
      "Hola, quiero recibir una propuesta de viaje personalizada.",
      "",
      `Nombre: ${name}`,
      `Email: ${email}`,
      destination ? `Destino: ${destination}` : "",
      travelers ? `Viajeros: ${travelers}` : "",
      message ? `\nMensaje: ${message}` : "",
    ].filter(Boolean)

    await new Promise((resolve) => setTimeout(resolve, 600))
    window.open(whatsappUrl(lines.join("\n")), "_blank")
    setIsSubmitting(false)
    setSent(true)
    form.reset()
  }

  return (
    <section className="py-20 lg:py-28 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl text-balance">
              Tu próxima aventura comienza aquí.
            </h2>
            <p className="mt-6 text-lg text-background/80 leading-relaxed">
              Déjanos tus datos y un especialista se pondrá en contacto contigo para
              diseñar una propuesta a la medida de tus expectativas.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-background/60">
                    BASE DE OPERACIONES
                  </p>
                  <p className="text-background">Ayacucho, Peru</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-background/60">
                    CONTACTO DIRECTO
                  </p>
                  <p className="text-background">{siteConfig.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-background/80 mb-2"
                  >
                    Nombre Completo
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/50 focus:border-primary"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-background/80 mb-2"
                  >
                    Correo Electrónico
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/50 focus:border-primary"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="destination"
                    className="block text-sm font-medium text-background/80 mb-2"
                  >
                    Destino de Interés
                  </label>
                  <Select name="destination">
                    <SelectTrigger className="bg-background/10 border-background/20 text-background">
                      <SelectValue placeholder="Selecciona un destino" />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations.map((dest) => (
                        <SelectItem key={dest} value={dest.toLowerCase()}>
                          {dest}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label
                    htmlFor="travelers"
                    className="block text-sm font-medium text-background/80 mb-2"
                  >
                    N° de Viajeros
                  </label>
                  <Input
                    id="travelers"
                    name="travelers"
                    type="number"
                    min="1"
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/50 focus:border-primary"
                    placeholder="2"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-background/80 mb-2"
                >
                  Mensaje o Detalles del Viaje
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/50 focus:border-primary resize-none"
                  placeholder="Cuéntanos sobre tu viaje ideal..."
                />
              </div>

              {sent ? (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 px-6 py-4 text-base font-semibold text-background">
                  <CheckCircle2 className="h-5 w-5 text-[#25D366]" />
                  ¡Listo! Te abrimos WhatsApp con tu solicitud.
                </div>
              ) : (
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "ENVIANDO..."
                    : "QUIERO MI EXPERIENCIA PERSONALIZADA"}
                </Button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
