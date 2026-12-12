"use client"

import { Star, Quote } from "lucide-react"
import { testimonials } from "@/lib/data/testimonials"
import { ScrollAnimation } from "@/components/ui/scroll-animation"

export function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <ScrollAnimation className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Lo que dicen nuestros viajeros
          </h2>
          <p className="mt-3 text-muted-foreground">
            Experiencias reales compartidas por quienes ya viajaron con nosotros.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <ScrollAnimation key={item.id} delay={0.05 * index} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm">
                <Quote className="h-8 w-8 text-secondary/60" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                  {item.text}
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.location} · {item.tour}
                    </p>
                  </div>
                  <div className="flex gap-0.5" aria-label={`${item.rating} estrellas`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < item.rating ? "fill-secondary text-secondary" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
