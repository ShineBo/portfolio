import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Container, GitCommitHorizontal } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { ProjectsGrid } from "@/components/projects/projects-grid"
import { DockerLinks } from "@/components/shared/docker-links"
import { siteConfig } from "@/config/site"
import { PageHero } from "@/components/shared/page-hero"
import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import {
  archiveProjects,
  documentedProjectCount,
  getProjectHref,
  projects,
} from "@/data/projects"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software projects by Shine Bo Bo, including file recovery, e-commerce, Docker services, academic research and contributions to shared repositories.",
}

const contributionProjects = projects.filter(
  (project) => project.relationship === "external-contributor"
)

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project archive"
        title="Software projects and labs"
        description="Explore full-stack applications, service integration labs, research and team projects. Each case study explains my part and the engineering decisions behind the work."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
          <span>
            <strong className="text-xl text-foreground">{documentedProjectCount}</strong> projects & exercises
          </span>
          <span>
            <strong className="text-xl text-foreground">{projects.length}</strong> detailed case studies
          </span>
          <span>
            <strong className="text-xl text-foreground">{contributionProjects.length}</strong> external contributions
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary">
          <a className="focus-ring inline-flex items-center gap-1 hover:underline" href="#labs">Labs &amp; exercises ↓</a>
          <a className="focus-ring inline-flex items-center gap-1 hover:underline" href={siteConfig.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="size-4" /></a>
          <a className="focus-ring inline-flex items-center gap-1 hover:underline" href={siteConfig.links.docker} target="_blank" rel="noreferrer"><Container className="size-4" /> Docker Hub <ArrowUpRight className="size-4" /></a>
        </div>
      </PageHero>

      <SectionContainer className="pt-8 sm:pt-10 lg:pt-10">
        <h2 className="sr-only">Case studies</h2>
        <ProjectsGrid projects={projects} />
        <details className="mt-8 text-sm leading-6 text-muted-foreground">
          <summary className="focus-ring w-fit cursor-pointer font-medium text-foreground">How I count projects</summary>
          <p className="mt-3 max-w-3xl">I group related repositories, prototypes and container images under one project. The total includes the case studies and learning archive, with contributions counted once. I left out an empty repository and a fork without original work. I reviewed my GitHub and Docker Hub listings in December 2026.</p>
        </details>
      </SectionContainer>

      <SectionContainer className="border-t border-border/50">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Public collaboration"
            title="Work in shared repositories"
            description="These repositories belong to other GitHub users. The summaries below are limited to work visible in commits and merged pull requests attributed to my account."
          />
          <Reveal delay={0.08}>
            <p className="max-w-md rounded-2xl border border-border/70 bg-card/55 p-4 text-sm leading-6 text-muted-foreground">
              Contribution counts can include merge commits, so the case studies describe verified implementation work instead of using counts as a skill rating.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {contributionProjects.map((project, index) => {
            const repository = project.repositories[0]

            return (
              <Reveal key={project.slug} delay={index * 0.05} className="h-full">
                <article className="interactive-card glass-panel flex h-full flex-col rounded-3xl p-7 transition-all duration-500">
                  <div className="flex items-start justify-between gap-4">
                    <Badge variant="outline" className="border-primary/25 bg-primary/8 text-primary">
                      External contribution
                    </Badge>
                    <GitCommitHorizontal className="size-5 text-primary" />
                  </div>
                  <p className="mt-6 font-mono text-[0.65rem] font-semibold text-muted-foreground">
                    {repository.owner}
                  </p>
                  <h2 className="mt-2 text-xl font-bold tracking-[-0.03em]">{project.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.role}</p>
                  <ul className="mt-5 flex-1 space-y-2 border-t border-border/60 pt-5">
                    {project.contributions.slice(0, 2).map((contribution) => (
                      <li key={contribution} className="text-sm leading-6 text-muted-foreground">
                        · {contribution}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={getProjectHref(project)}
                    className="focus-ring mt-6 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-primary transition-colors hover:text-foreground"
                  >
                    See contribution evidence <ArrowUpRight className="size-4" />
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>
      </SectionContainer>

      <SectionContainer id="labs" className="border-t border-border/50">
        <SectionHeading
          eyebrow="Learning archive"
          title="Labs and smaller exercises"
          description="Guided labs, project specifications, interface studies and early experiments. Public code and container images are linked where available."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {archiveProjects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 4) * 0.035} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card/45 p-5 transition-colors hover:border-primary/25 hover:bg-card/75 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="h-6 text-[0.66rem]">
                      {project.context}
                    </Badge>
                    <span className="font-mono text-[0.65rem] text-muted-foreground">{project.year}</span>
                  </div>
                  {project.repository ? (
                    <Link
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="focus-ring grid size-9 place-items-center rounded-full border border-border/80 text-muted-foreground transition-all group-hover:border-primary/30 group-hover:text-primary"
                    >
                      <ArrowUpRight className="size-4" />
                    </Link>
                  ) : null}
                </div>
                <h2 className="mt-5 text-lg font-bold tracking-[-0.025em]">{project.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{project.note}</p>
                <p className="mt-5 border-t border-border/60 pt-4 font-mono text-[0.67rem] text-muted-foreground">
                  {project.technology}
                </p>
                {project.dockerImages && <DockerLinks images={project.dockerImages} />}
              </article>
            </Reveal>
          ))}
        </div>
      </SectionContainer>
    </>
  )
}
