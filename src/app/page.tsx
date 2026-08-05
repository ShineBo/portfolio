import { ActivitiesSection } from "@/components/sections/activities-section"
import { ContactCtaSection } from "@/components/sections/contact-cta-section"
import { EducationSection } from "@/components/sections/education-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section"
import { HeroSection } from "@/components/sections/hero-section"
import { SkillsSection } from "@/components/sections/skills-section"

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <FeaturedProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ActivitiesSection />
      <ContactCtaSection />
    </div>
  )
}
