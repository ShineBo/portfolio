import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowUpRight,
  BookOpen,
  Container,
  FlaskConical,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers3,
  MessagesSquare,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { CredentialCard } from "@/components/shared/credential-card"
import { PageHero } from "@/components/shared/page-hero"
import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { ausCredential } from "@/data/credentials"
import {
  evidenceGuide,
  learningAreas,
  skillCategories,
  softSkills,
  type SkillEvidence,
} from "@/data/skills"

export const metadata: Metadata = {
  title: "Skills",
  description:
    "A project-backed view of Shine Bo Bo's technical exposure, software engineering direction, current learning goals, and evidence-based collaboration strengths.",
}

const categoryIcons: Record<string, typeof Code2> = {
  "Software Engineering Foundations": BookOpen,
  "Containers & Service Integration": Container,
  "Testing & Recovery": FlaskConical,
  "Web Interfaces": Code2,
  "APIs & Backend": Server,
  "Data & Web Systems": Database,
  "AI & Data Projects": BrainCircuit,
  "IoT & Digital Engineering": Cpu,
  "Systems, Networks & Security Foundations": ShieldCheck,
  "PC Hardware, Equipment Resale & Customer Support": Wrench,
  "Java & Application Foundations": Layers3,
  "Development Tools & AI-Assisted / Agentic Workflow": GitBranch,
}

const technicalEvidence: Exclude<SkillEvidence, "learning-now">[] = [
  "repeated-project-use",
  "practical-experience",
  "project-exposure",
  "coursework-exposure",
]

const evidenceStyles: Record<SkillEvidence, string> = {
  "repeated-project-use": "border-primary/25 bg-primary/10 text-primary",
  "practical-experience": "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "project-exposure": "border-border/80 bg-secondary/75 text-secondary-foreground",
  "coursework-exposure": "border-border/80 bg-card text-muted-foreground",
  "learning-now": "border-primary/25 bg-primary/10 text-primary",
}

function evidenceLabel(level: SkillEvidence) {
  return evidenceGuide.find((item) => item.level === level)?.label ?? level
}

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills in practice"
        title="What I’ve used and where"
        description="My software experience comes from coursework, personal and team projects, and research. The labels show how I’ve used each skill, including hands-on experience with hardware and customers."
      >
        <nav aria-label="Skills sections" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary">
          <a href="#technical" className="focus-ring hover:underline">Technical skills ↓</a>
          <a href="#people" className="focus-ring hover:underline">People skills ↓</a>
          <a href="#learning" className="focus-ring hover:underline">Learning goals ↓</a>
        </nav>
      </PageHero>

      <SectionContainer id="technical" className="pt-8 sm:pt-10 lg:pt-10">
        <details className="mb-6 rounded-2xl border bg-card p-5">
          <summary className="focus-ring w-fit cursor-pointer text-sm font-semibold">How to read the experience labels</summary>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {evidenceGuide.map(item => (
              <div key={item.level}>
                <dt className="text-sm font-semibold">{item.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</dd>
              </div>
            ))}
          </dl>
        </details>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.title] ?? Sparkles

            return (
              <Reveal key={category.title} delay={(index % 3) * 0.05} className="h-full">
                <article className="interactive-card glass-panel group h-full rounded-3xl p-7 transition-all duration-500">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-[0.65rem] font-semibold text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="mt-7 text-xl font-bold tracking-[-0.03em]">{category.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{category.description}</p>

                  <div className="mt-6 space-y-5 border-t border-border/60 pt-5">
                    {technicalEvidence.map((level) => {
                      const skills = category.skills.filter((skill) => skill.evidence === level)

                      if (skills.length === 0) return null

                      return (
                        <div key={level}>
                          <p className="mb-2.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            {evidenceLabel(level)}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                              <Badge
                                key={skill.name}
                                variant="outline"
                                className={`h-auto min-h-7 max-w-full whitespace-normal px-2.5 py-1 text-left font-normal ${evidenceStyles[skill.evidence]}`}
                              >
                                {skill.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {category.projectExamples.length > 0 || category.evidenceNote ? (
                    <div className="mt-6 border-t border-border/60 pt-5">
                      <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {category.projectExamples.length > 0 ? "Project evidence" : "Evidence context"}
                      </p>
                      {category.projectExamples.length > 0 ? (
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                          {category.projectExamples.map((project) => (
                            <Link
                              key={project.slug}
                              href={`/projects/${project.slug}`}
                              className="focus-ring inline-flex items-center gap-1 rounded-full text-xs font-semibold text-primary transition-colors hover:text-foreground"
                            >
                              {project.label} <ArrowUpRight className="size-3" />
                            </Link>
                          ))}
                        </div>
                      ) : null}
                      {category.evidenceNote ? (
                        <p className="mt-3 text-xs leading-5 text-muted-foreground">{category.evidenceNote}</p>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            )
          })}
        </div>
      </SectionContainer>

      <SectionContainer id="people" className="border-t border-border/50">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="How I work"
              title="Working with people"
              description="These strengths are supported by leadership, customer conversations, group projects, research, presentations, volunteering, and cross-cultural collaboration."
            />
            <div className="mt-8">
              <CredentialCard credential={ausCredential} compact />
            </div>
          </div>

          <div className="divide-y divide-border/70 border-y border-border/70">
            {softSkills.map((skill, index) => (
              <Reveal key={skill.title} delay={index * 0.04}>
                <article className="grid gap-4 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <span className="grid size-10 place-items-center rounded-2xl bg-secondary text-primary">
                    {index === 0 ? (
                      <MessagesSquare className="size-4" />
                    ) : (
                      <span className="font-mono text-[0.65rem] font-bold">0{index + 1}</span>
                    )}
                  </span>
                  <div>
                    <h2 className="text-lg font-bold tracking-[-0.025em]">{skill.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{skill.evidence}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionContainer>

      <SectionContainer id="learning" className="border-t border-border/50">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Learning goals in progress"
            title="What I’m practising next"
            description="I want to keep improving the way I design, test and deliver software while drawing on my wider Digital Engineering studies."
          />
          <Reveal delay={0.08}>
            <div className="flex max-w-md items-start gap-3 rounded-2xl border border-primary/20 bg-primary/8 p-4 text-sm leading-6 text-muted-foreground">
              <Target className="mt-0.5 size-5 shrink-0 text-primary" />
              My next step is to make tests and release checks as repeatable as the local container setup.
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {learningAreas.map((area, index) => (
            <Reveal key={area.title} delay={(index % 3) * 0.05} className="h-full">
              <article className="interactive-card glass-panel h-full rounded-3xl p-7 transition-all duration-500">
                <Badge variant="outline" className={evidenceStyles["learning-now"]}>
                  Learning now
                </Badge>
                <h2 className="mt-6 text-xl font-bold tracking-[-0.03em]">{area.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{area.focus}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionContainer>
    </>
  )
}
