import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { BrandLockup } from "@/components/brand-lockup"
import { ShowcaseBanner } from "@/components/showcase-banner"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { TimelineSection } from "@/components/timeline-section"
import { AiConnectionSection } from "@/components/ai-connection-section"
import { ResearcherProfileSection } from "@/components/researcher-profile-section"
import { ReportsSection } from "@/components/reports-section"
import { DataCompletionSection } from "@/components/data-completion-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { ExperienceSection } from "@/components/experience-section"
import { AboutSection } from "@/components/about-section"
import { PreparationSection } from "@/components/preparation-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("home", lang) : {}
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <BrandLockup />
      <ShowcaseBanner />
      <HeroSection />
      <ServicesSection />
      <TimelineSection />
      <AiConnectionSection />
      <ReportsSection />
      <ResearcherProfileSection />
      <DataCompletionSection />
      <CaseStudiesSection />
      <ExperienceSection />
      <AboutSection />
      <PreparationSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
