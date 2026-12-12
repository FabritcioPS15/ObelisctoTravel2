import { CarouselHero } from "@/components/home/hero-section"
import { ExperienceSearch } from "@/components/home/experience-search"
import { ExperiencesGrid } from "@/components/home/experiences-grid"
import { PopularTours } from "@/components/home/popular-tours"
import { PackagesPreview } from "@/components/home/packages-preview"
import { AboutSection } from "@/components/home/about-section"
import { BenefitsSection } from "@/components/home/benefits-section"
import { Testimonials } from "@/components/home/testimonials"
import { HomeFAQ } from "@/components/home/home-faq"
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
      <ExperienceSearch />
      <ScrollAnimation delay={0.05}>
        <ExperiencesGrid />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <PopularTours />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <PackagesPreview />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <BenefitsSection />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <AboutSection />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Testimonials />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <HomeFAQ />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <ContactForm />
      </ScrollAnimation>
    </>
  )
}
