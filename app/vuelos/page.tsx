"use client"

import { useState } from "react"
import { PageBanner } from "@/components/ui/page-banner"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import { FlightSearchForm } from "@/components/vuelos/flight-search-form"
import { FlightResults } from "@/components/vuelos/flight-results"
import { FlightInfo } from "@/components/vuelos/flight-info"
import { mockFlights, type Flight } from "@/lib/data/flights"

export default function VuelosPage() {
  const [searchResults, setSearchResults] = useState<Flight[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (params: {
    origin: string
    destination: string
    departureDate: string
    returnDate: string
    passengers: number
  }) => {
    setIsSearching(true)
    setHasSearched(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const filtered = mockFlights.filter(
      (flight) =>
        flight.originCode === params.origin &&
        flight.destinationCode === params.destination
    )

    setSearchResults(filtered)
    setIsSearching(false)
  }

  return (
    <>
      <PageBanner
        pageKey="vuelos"
        backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
        className="h-[35vh] min-h-[280px]"
      />

      <ScrollAnimation>
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <FlightSearchForm onSearch={handleSearch} />

          {hasSearched && (
            <FlightResults flights={searchResults} isSearching={isSearching} />
          )}
        </div>
      </section>
      </ScrollAnimation>

      <ScrollAnimation delay={0.05}>
        <FlightInfo />
      </ScrollAnimation>
    </>
  )
}
