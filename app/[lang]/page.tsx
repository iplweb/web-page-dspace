import type { Metadata } from "next"
import { isLanguage, type Language } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { BrandLockup } from "@/components/brand-lockup"
import { ShowcaseBanner } from "@/components/showcase-banner"
import { HeroSection } from "@/components/hero-section"
import { PageContents } from "@/components/page-contents"
import { StructuredData } from "@/components/structured-data"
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

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return (
    <main className="min-h-screen bg-background">
      <BrandLockup />
      <ShowcaseBanner />
      <HeroSection />
      <PageContents />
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
      {isLanguage(lang) && <StructuredData page="home" language={lang as Language} />}
    </main>
  )
}
