"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollAnimation } from "@/components/ui/scroll-animation"

const faqs = [
  {
    q: "¿Cómo reservo un tour en Obelisco Travel?",
    a: "Elige el tour que te interesa, revisa el precio por persona y haz clic en «Reservar por WhatsApp». También puedes escribirnos directamente o usar el formulario de cotización para recibir una propuesta personalizada.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Aceptamos transferencia bancaria, depósito y Yape. Para paquetes turísticos, la reserva se confirma con un 50% de adelanto y el saldo restante se paga al momento del recojo en aeropuerto o terminal terrestre.",
  },
  {
    q: "¿Los tours incluyen transporte y guía?",
    a: "Sí. Todos nuestros tours incluyen movilidad turística, guía oficial certificado, entradas a los atractivos y el apoyo logístico necesario. Revisa la sección «¿Qué incluye?» de cada tour para el detalle exacto.",
  },
  {
    q: "¿Puedo personalizar un tour o paquete?",
    a: "Por supuesto. Diseñamos itinerarios a medida según tus fechas, número de viajeros, presupuesto y preferencias. Contáctanos con tu idea y te enviaremos una propuesta en menos de 24 horas.",
  },
  {
    q: "¿Qué pasa si necesito cancelar o reprogramar?",
    a: "Entendemos que los planes cambian. Contáctanos por WhatsApp con anticipación y gestionaremos la reprogramación o el reembolso según las condiciones de cada servicio.",
  },
  {
    q: "¿Atienden en otros idiomas?",
    a: "Nuestro sitio está disponible en español, inglés y portugués, y podemos coordinar guías en inglés según la disponibilidad. Indícanos tu preferencia al momento de reservar.",
  },
]

export function HomeFAQ() {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-muted-foreground">
            Todo lo que necesitas saber antes de reservar tu experiencia en Ayacucho.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border-border/60 bg-card px-5 rounded-xl mb-3 border"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollAnimation>
      </div>
    </section>
  )
}
