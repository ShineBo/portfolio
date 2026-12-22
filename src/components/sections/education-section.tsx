import Link from "next/link"
import { ArrowUpRight, Award, GraduationCap } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { education } from "@/data/education"

export function EducationSection() {
  return (
    <SectionContainer className="border-t border-border/50">
      <SectionHeading
        eyebrow="Education"
        title="My academic path"
        description="I studied Computer Science in a liberal arts program in Myanmar. At PSU Phuket, I’m building on that foundation through software engineering and hands-on work with connected systems."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {education.slice().reverse().map((item, index) => (
          <Reveal key={item.degree} delay={index * 0.08} className="h-full">
            <article className="glass-panel interactive-card relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-500 sm:p-9">
              <div className="absolute -right-12 -top-12 size-40 rounded-full border border-primary/10 bg-primary/5" />
              <div className="relative flex items-start justify-between gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <GraduationCap className="size-5" />
                </span>
                <Badge className="h-auto min-w-0 shrink whitespace-normal py-1 text-right" variant={item.status === "Graduated" ? "secondary" : "default"}>{item.status}</Badge>
              </div>
              <h3 className="relative mt-8 text-2xl font-bold tracking-[-0.035em]">{item.degree}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground">{item.school}</p>
              {item.program || item.faculty ? (
                <p className="relative mt-1 text-xs text-muted-foreground">
                  {[item.program, item.faculty].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              <div className="relative mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/60 pt-5 text-sm">
                <strong className="font-semibold">{item.period}</strong>
                {item.gpa ? (
                  <span className="text-muted-foreground">
                    {item.progress ? "Cumulative GPA" : "GPA"} <strong className="text-foreground">{item.gpa}</strong>
                  </span>
                ) : null}
                {item.progress ? (
                  <span className="w-full text-xs text-muted-foreground">
                    {item.progress.credits} credits completed through {item.progress.latest.period}
                  </span>
                ) : null}
              </div>
              {item.distinction ? (
                <p className="relative mt-5 inline-flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <Award className="size-4" />
                  {item.distinction.title}
                </p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
      <Link href="/education" className="focus-ring mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        Coursework and awards <ArrowUpRight className="size-4" />
      </Link>
    </SectionContainer>
  )
}
