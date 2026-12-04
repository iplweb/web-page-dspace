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

// Added metadata for better SEO
export const metadata = {
  title: "DSpace Services - Professional Consulting & Development",
  description:
    "Expert DSpace consulting and development services by Michal Pasternak. Specializing in DSpace upgrades, translations, customization, plugins, and server optimization.",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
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
