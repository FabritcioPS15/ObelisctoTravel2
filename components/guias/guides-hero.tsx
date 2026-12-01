export function GuidesHero() {
  return (
    <section className="relative h-[50vh] min-h-[350px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 text-left text-white sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl text-balance">
            Nuestros Master Guides
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 leading-relaxed">
            Conoce al equipo de expertos que harán de tu viaje una experiencia
            inolvidable. Locales apasionados, certificados internacionalmente.
          </p>
        </div>
      </div>
    </section>
  )
}
