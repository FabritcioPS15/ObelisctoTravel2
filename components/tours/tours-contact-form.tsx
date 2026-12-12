"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { whatsappUrl } from "@/lib/seo/site"

export function ToursContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "")
    const email = String(data.get("email") || "")

    const lines = [
      "Hola, quiero comenzar a trazar mi ruta.",
      "",
      `Nombre: ${name}`,
      `Email: ${email}`,
    ]

    await new Promise((resolve) => setTimeout(resolve, 600))
    window.open(whatsappUrl(lines.join("\n")), "_blank")
    setIsSubmitting(false)
    setSent(true)
    form.reset()
  }

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-2xl px-4 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Comienza a trazar tu ruta
        </h2>
        <p className="mt-4 text-muted-foreground">
          Déjanos tus datos y uno de nuestros Master Guides se pondrá en contacto
          contigo en las próximas 24 horas para comenzar a diseñar tu experiencia privada.
        </p>

        {sent ? (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-10">
            <CheckCircle2 className="h-10 w-10 text-[#25D366]" />
            <p className="text-lg font-semibold text-foreground">¡Listo!</p>
            <p className="text-sm text-muted-foreground">
              Te abrimos WhatsApp con tu solicitud. Presiona enviar allí para contactarnos.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-1 text-sm font-medium text-primary hover:underline"
            >
              Enviar otra solicitud
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-4 text-left">
            <Input
              name="name"
              placeholder="Nombre completo"
              required
              className="bg-background"
            />
            <Input
              name="email"
              type="email"
              placeholder="Correo electrónico"
              required
              className="bg-background"
            />
            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? "PREPARANDO..." : "SOLICITA TU ITINERARIO PRIVADO"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Se abrirá WhatsApp con tu mensaje listo para enviar.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
