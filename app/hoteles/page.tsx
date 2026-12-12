"use client"

import { useMemo, useState } from "react"
import { PageBanner } from "@/components/ui/page-banner"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { HotelsFilters } from "@/components/hoteles/hotels-filters"
import { HotelCard } from "@/components/hoteles/hotel-card"
import { hotels } from "@/lib/data/hotels"

export default function HotelesPage() {
  const [selectedZone, setSelectedZone] = useState("Todos")
  const [selectedType, setSelectedType] = useState("all")

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesZone = selectedZone === "Todos" || hotel.zone === selectedZone
      const matchesType = selectedType === "all" || hotel.type === selectedType
      return matchesZone && matchesType
    })
  }, [selectedZone, selectedType])

  return (
    <>
      <PageBanner
        pageKey="hoteles"
        backgroundImage="https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=1920&q=80"
        className="h-[35vh] min-h-[280px]"
      />

      <ScrollAnimation>
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <HotelsFilters
            selectedZone={selectedZone}
            selectedType={selectedType}
            onZoneChange={setSelectedZone}
            onTypeChange={setSelectedType}
          />

          {filteredHotels.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-xl border border-border bg-muted/30 p-12 text-center">
              <h2 className="text-lg font-semibold text-foreground">No hay alojamientos disponibles</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Intenta seleccionar otra zona o tipo de alojamiento.
              </p>
            </div>
          )}
        </div>
      </section>
      </ScrollAnimation>
    </>
  )
}
