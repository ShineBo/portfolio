import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Braces, Compass, Target, Users } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { InternshipAvailability } from "@/components/shared/internship-availability"
import { PageHero } from "@/components/shared/page-hero"
import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Shine Bo Bo, a Computer Science graduate and Digital Engineering student focused on software engineering, with project, hardware, international, and leadership experience.",
}

const profileCards = [
  {
    title: "People and technology",
    description: "Studying computer science alongside ethics and social sciences taught me to ask who a design helps and who might find it hard to use.",
    icon: Braces,
  },
  {
    title: "Software and hardware",
    description: "Building PCs and studying networks and connected devices have made me curious about how software behaves on the hardware people use.",
    icon: Compass,
  },
  {
    title: "Leadership across cultures",
    description: "I lead the PSU Phuket International Student Club and serve as a committee member in the Media & Communication Department of the AUS Fellows Society. Both roles build on my experience in international programs.",
    icon: Users,
  },
]

const focusAreas = [
  "Understanding user and stakeholder needs before deciding what to build",
  "Building maintainable full-stack systems with accessible interfaces, clear APIs, and sensible data models",
  "Strengthening testing, debugging, documentation, and software-quality habits",
  "Using AI-assisted and agentic development responsibly, with personal review and automated checks",
  "Deepening broader Digital Engineering foundations across networks, security, IoT, and connected systems",
  "Communicating technical work through active listening, documentation, presentations, and cross-cultural teamwork",
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About me"
        title="From building PCs to building software"
        description="When I built PCs for customers, I started by asking what they wanted to do with their computer. I still start there when I build software."
      />

      <SectionContainer>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[min(82%,17rem)] sm:max-w-[315px] lg:mx-0">
            <div className="absolute -inset-4 -z-10 -rotate-3 rounded-[2.25rem] border border-primary/15 bg-primary/6" />
            <div className="glass-panel relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[1.45rem]">
                <Image
                  src="/images/profile.jpg"
                  alt="Portrait of Shine Bo Bo"
                  fill
                  preload
                  sizes="(max-width: 640px) 270px, 315px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="My story"
              title="Why I chose software engineering"
              description="I earned my Computer Science degree through the Liberal Arts Program at the Myanmar Institute of Theology. I’m now studying Digital Engineering at Prince of Songkla University, Phuket Campus. I chose software engineering because I enjoy working out what people need and turning those ideas into applications they can use."
            />
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
                I’m especially interested in full-stack and backend development. My work on student projects and in research has taught me to test my assumptions and learn from teammates. Outside the classroom, student leadership and community work have shaped my interest in inclusion, sustainability and mental health.
              </p>
              <Button asChild className="mt-8">
                <Link href="/projects">
                  See what I&apos;ve built
                  <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16">
          <InternshipAvailability />
        </Reveal>

        <div className="mt-20 grid gap-5 lg:grid-cols-3">
          {profileCards.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.06} className="h-full">
              <article className="interactive-card glass-panel h-full rounded-3xl p-7 transition-all duration-500">
                <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h2 className="mt-8 text-xl font-bold tracking-[-0.03em]">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="border-t border-border/50">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <SectionHeading
            eyebrow="Software engineering direction"
            title="What I want to learn on a team"
            description="I want to learn how engineers work together, from the first conversation with a user to supporting the software after release."
          />

          <Reveal>
            <div className="divide-y divide-border/70 border-y border-border/70">
              {focusAreas.map((item, index) => (
                <div key={item} className="grid grid-cols-[auto_1fr] gap-4 py-5 sm:gap-6 sm:py-6">
                  <span className="font-mono text-xs font-semibold text-primary">0{index + 1}</span>
                  <p className="text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-secondary/75 p-4 text-sm text-secondary-foreground">
              <Target className="size-5 shrink-0 text-primary" />
              <p><strong>Next goal:</strong> contribute to a software or digital product team where I can ship reviewed work, support users, and keep learning from experienced engineers.</p>
            </div>
          </Reveal>
        </div>
      </SectionContainer>
    </>
  )
}
