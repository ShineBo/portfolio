import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import {
  getProjectHref,
  projectContextLabels,
  projectDomainLabels,
  projectRelationshipLabels,
  type Project,
} from "@/data/projects"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectVisual } from "@/components/shared/project-visual"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const primaryRepository = project.repositories[0]

  return (
    <Card className={cn("interactive-card h-full p-0", className)}>
      <Link
        href={getProjectHref(project)}
        aria-label={`View ${project.title} case study`}
        className="focus-ring flex h-full flex-col rounded-3xl"
        style={{ outlineOffset: -4 }}
      >
        <ProjectVisual project={project} />

        <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="h-6 px-2.5 text-[0.68rem]">
                {projectDomainLabels[project.domains[0]]}
              </Badge>
              {project.relationship === "external-contributor" ? (
                <Badge variant="outline" className="h-6 px-2.5 text-[0.68rem] text-primary">
                  Contribution
                </Badge>
              ) : null}
            </div>
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-border/80 transition-all duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:border-primary/35 group-hover/card:bg-primary group-hover/card:text-primary-foreground">
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <h3 className="mt-3 text-xl font-bold tracking-[-0.035em] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-3 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              <span>
                {projectContextLabels[project.context]} · {projectRelationshipLabels[project.relationship]}
              </span>
              <span className="shrink-0">{project.year}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-foreground/80">
              {project.relationship === "external-contributor"
                ? `Repository · ${primaryRepository.owner}`
                : `My role · ${project.role}`}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
