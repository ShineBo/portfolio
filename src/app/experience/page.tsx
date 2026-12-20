import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, BriefcaseBusiness, Check, Milestone, Users } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/shared/page-hero"
import { SectionContainer } from "@/components/shared/section-container"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { experiences } from "@/data/experience"

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Research, freelance PC hardware, customer, operations, and AIESEC experience that shows Shine Bo Bo's practical problem-solving, communication, and ownership.",
}

const transferableStrengths = [
  "Clarifying needs and constraints",
  "Systems thinking and trade-offs",
  "Testing, diagnosis, and evidence",
  "Stakeholder communication and ownership",
]

export default function ExperiencePage() {
  const workExperience = experiences.filter((item) => item.type !== "Student Leadership")

  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Research, freelance work and event logistics"
        description="Research, customer work, PC building and resale, family-business operations, and event delivery have strengthened how I understand needs, compare trade-offs, test, troubleshoot, communicate, and follow through."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="outline">
            <Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness />
              View LinkedIn
              <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/activities">
              <Users />
              Leadership & activities
            </Link>
          </Button>
        </div>
      </PageHero>

      <SectionContainer>
        <Reveal className="mx-auto mb-12 max-w-5xl rounded-3xl border border-primary/20 bg-primary/6 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">How the experience connects</p>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Customer and resale work trained me to uncover intended use, budget, condition, and compatibility constraints. PC building made testing and diagnosis concrete; research strengthened evaluation and documentation; and event work strengthened coordination when needs changed.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {transferableStrengths.map((strength) => (
              <Badge key={strength} variant="secondary" className="h-auto max-w-full whitespace-normal py-1 text-left">{strength}</Badge>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto max-w-5xl">
          {workExperience.map((item, index) => (
            <Reveal key={`${item.role}-${item.organization}`} delay={(index % 2) * 0.06}>
              <article className="relative grid gap-6 border-b border-border/70 py-10 first:pt-0 last:border-b-0 lg:grid-cols-[0.38fr_1fr] lg:gap-14">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary">
                      <Milestone className="size-4" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-primary">{item.period}</span>
                  </div>
                  <Badge variant="secondary" className="mt-4 h-auto max-w-full whitespace-normal py-1 text-left">{item.type}</Badge>
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-[-0.04em] sm:text-3xl">{item.role}</h2>
                  <p className="mt-2 text-sm font-semibold text-primary">{item.organization}</p>
                  <p className="mt-5 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{item.description}</p>
                  <ul className="mt-6 grid gap-3 rounded-2xl border border-border/60 bg-card/50 p-5 md:grid-cols-3">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionContainer>
    </>
  )
}
