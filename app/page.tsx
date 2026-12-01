import { CarouselHero } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { ExperiencesGrid } from "@/components/home/experiences-grid"
import { BenefitsSection } from "@/components/home/benefits-section"
import { ContactForm } from "@/components/home/contact-form"
import { ScrollAnimation } from "@/components/ui/scroll-animation"
import type { Metadata } from "next"
import { siteConfig } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
}

export default function HomePage() {
  return (
    <>
      <CarouselHero />
      <ScrollAnimation delay={0.05}>
        <AboutSection />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <ExperiencesGrid />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <BenefitsSection />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <ContactForm />
      </ScrollAnimation>
    </>
  )
}
