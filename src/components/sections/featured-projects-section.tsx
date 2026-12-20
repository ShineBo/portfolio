import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ProjectCard } from "@/components/shared/project-card"
import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { documentedProjectCount, isFeaturedProject, projects } from "@/data/projects"

export function FeaturedProjectsSection() {
  const featuredProjects = projects
    .filter(isFeaturedProject)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
    .slice(0, 4)

  return (
    <SectionContainer id="featured-work" className="pt-12 sm:pt-14 lg:pt-16">
      <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Project portfolio"
          title="Selected projects"
          description="A selection of web applications and backend services I’ve built on my own and with teammates."
        />

        <Button asChild variant="outline" className="self-start sm:self-auto">
          <Link href="/projects">
            All projects ({documentedProjectCount})
            <ArrowRight />
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </SectionContainer>
  )
}
