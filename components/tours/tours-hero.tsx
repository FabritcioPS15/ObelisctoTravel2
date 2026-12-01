export function ToursHero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 text-left text-white sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl text-balance">
            Tours Privados: Tu viaje, a tu ritmo.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 leading-relaxed">
            Diseñamos itinerarios exclusivos que se adaptan a tus preferencias y tiempos.
            Lujo es tener el control total de tu experiencia.
          </p>
        </div>
      </div>
    </section>
  )
}
