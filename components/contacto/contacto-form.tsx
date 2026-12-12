"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { format } from "date-fns"
import { es, enUS, ptBR } from "date-fns/locale"
import { DateRange } from "react-day-picker"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { DateInfoIcon } from "@/components/ui/date-info-icon"
import { useLang } from "@/lib/store/lang"
import { whatsappUrl } from "@/lib/seo/site"

const dateLocales = { es, en: enUS, pt: ptBR }

export function ContactoForm() {
  const { locale } = useLang()
  const [date, setDate] = useState<DateRange | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const data = new FormData(form)
    const nombre = String(data.get("nombre") || "")
    const email = String(data.get("email") || "")
    const telefono = String(data.get("telefono") || "")
    const servicio = String(data.get("servicio") || "")
    const mensaje = String(data.get("mensaje") || "")

    let fechas = ""
    if (date?.from) {
      fechas = date.to
        ? `${format(date.from, "PPP", { locale: dateLocales[locale] })} - ${format(date.to, "PPP", { locale: dateLocales[locale] })}`
        : format(date.from, "PPP", { locale: dateLocales[locale] })
    }

    const lines = [
      "Hola, quiero información sobre sus servicios.",
      "",
      `Nombre: ${nombre}`,
      `Email: ${email}`,
      telefono ? `Teléfono: ${telefono}` : "",
      servicio ? `Servicio de interés: ${servicio}` : "",
      fechas ? `Fechas tentativas: ${fechas}` : "",
      mensaje ? `\nMensaje: ${mensaje}` : "",
    ].filter(Boolean)

    await new Promise((resolve) => setTimeout(resolve, 600))
    window.open(whatsappUrl(lines.join("\n")), "_blank")
    setIsSubmitting(false)
    setSent(true)
    form.reset()
    setDate(undefined)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-[#25D366]" />
        <p className="text-lg font-semibold text-foreground">
          ¡Mensaje listo!
        </p>
        <p className="text-sm text-muted-foreground">
          Te abrimos WhatsApp con tu consulta. Solo presiona enviar allí para contactarnos.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 text-sm font-medium text-primary hover:underline"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-foreground mb-1.5">Nombre completo *</label>
          <input type="text" id="nombre" name="nombre" required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition" placeholder="Tu nombre" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
          <input type="email" id="email" name="email" required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition" placeholder="tu@email.com" />
        </div>
      </div>
      <div>
        <label htmlFor="telefono" className="block text-sm font-medium text-foreground mb-1.5">Teléfono / WhatsApp</label>
        <input type="tel" id="telefono" name="telefono" className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition" placeholder="+51 999 999 999" />
      </div>
      <div>
        <label htmlFor="servicio" className="block text-sm font-medium text-foreground mb-1.5">Servicio de interés</label>
        <select id="servicio" name="servicio" className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition">
          <option value="">Selecciona una opción</option>
          <option value="tour">Tour específico</option>
          <option value="paquete">Paquete turístico</option>
          <option value="transporte">Servicio de transporte</option>
          <option value="hotel">Reserva de hotel</option>
          <option value="personalizado">Itinerario personalizado</option>
        </select>
      </div>
      <div>
        <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1.5">Fechas de viaje tentativas <DateInfoIcon /></label>
        <DatePickerWithRange date={date} setDate={setDate} />
      </div>
      <div>
        <label htmlFor="mensaje" className="block text-sm font-medium text-foreground mb-1.5">Mensaje *</label>
        <textarea id="mensaje" name="mensaje" rows={4} required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition resize-none" placeholder="Cuéntanos sobre tu viaje ideal: destinos de interés, número de personas, preferencias especiales..." />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-60"
      >
        {isSubmitting ? "Preparando mensaje..." : "Enviar mensaje"}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-center text-xs text-muted-foreground">
        Al enviar se abrirá WhatsApp con tu consulta lista para enviar.
      </p>
    </form>
  )
}
