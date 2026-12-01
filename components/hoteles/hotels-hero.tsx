export function HotelsHero() {
  return (
    <section className="relative h-[50vh] min-h-[350px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 text-left text-white sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl text-balance">
            Refugios y Hospedajes Premium
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 leading-relaxed">
            Descansa en ubicaciones privilegiadas. Desde lodges de montaña hasta
            haciendas coloniales, cada alojamiento ha sido seleccionado por su
            autenticidad y confort.
          </p>
        </div>
      </div>
    </section>
  )
}
