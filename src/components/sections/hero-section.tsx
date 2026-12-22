import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Container, Mail, MapPin } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { SectionContainer } from "@/components/shared/section-container"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { psuProgress } from "@/data/education"

const profiles = [
  { label: "GitHub", href: siteConfig.links.github, icon: Code2 },
  { label: "Docker Hub", href: siteConfig.links.docker, icon: Container },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: BriefcaseBusiness },
]

function Portrait() {
  return (
    <div className="relative isolate mx-auto aspect-square w-[76%] max-w-[340px]">
      <svg className="portrait-orbit pointer-events-none absolute -inset-[27%] -z-10 w-[154%] text-primary" viewBox="0 0 500 500" fill="none" aria-hidden="true">
        {Array.from({ length: 23 }, (_, index) => (
          <ellipse key={index} cx="250" cy="250" rx="240" ry="177" transform={`rotate(${index * 3.4 - 67} 250 250)`} stroke="currentColor" opacity={0.16 + index / 120} strokeWidth=".85" />
        ))}
        <circle cx="250" cy="250" r="209" stroke="currentColor" strokeDasharray="2 6" opacity=".48" />
        <circle cx="120" cy="86" r="5" fill="currentColor" />
        <circle cx="452" cy="304" r="6" fill="currentColor" />
        <path d="M81 343q0 20 20 20-20 0-20 20 0-20-20-20 20 0 20-20M409 85q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14" fill="currentColor" />
      </svg>
      <div className="absolute inset-0 overflow-hidden rounded-full border-[6px] border-background bg-secondary shadow-[0_22px_65px_-30px_#1147aa70] ring-1 ring-primary/20">
        <Image
          src="/images/profile.jpg"
          alt="Shine Bo Bo"
          fill
          preload
          sizes="(min-width: 768px) 340px, 220px"
          className="object-cover object-top"
        />
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <div className="intro-surface relative overflow-hidden">
      <SectionContainer className="relative grid items-center gap-y-10 py-12 sm:py-16 md:grid-cols-[1.2fr_1fr] md:gap-x-8 md:py-16 lg:py-18">
        <Reveal className="relative z-10">
          <Link href="/contact#internship-availability" className="focus-ring group inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium">
            <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
            {siteConfig.availability}
            <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
          <h1 className="mt-6 text-[clamp(2.8rem,8.1vw,6.6rem)] leading-[1.04] font-semibold tracking-[-0.060em] max-md:text-[clamp(2.8rem,13vw,5.5rem)]">
            Shine Bo Bo<span className="text-primary">.</span>
          </h1>
          <p className="mt-2 text-[clamp(1.13rem,2.25vw,1.9rem)] font-medium tracking-[-0.038em] text-primary">
            Full-stack &amp; backend development
          </p>
          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-muted-foreground lg:text-lg">
            I’m a Computer Science graduate studying Digital Engineering at PSU Phuket with a{" "}
            <Link href="/education" className="focus-ring rounded-sm font-medium text-foreground underline decoration-primary/35 underline-offset-4 hover:decoration-primary">
              cumulative GPA of <span className="whitespace-nowrap">{psuProgress.cumulativeGpa}</span>
            </Link>.{" "}
            I’m looking for a software engineering internship anywhere in Thailand and can start as early as June 2027.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="max-sm:h-11 max-sm:px-4 max-sm:text-sm">
              <Link href="#featured-work">View projects <ArrowDown /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="max-sm:h-11 max-sm:px-4 max-sm:text-sm">
              <Link href="/contact"><Mail /> Get in touch</Link>
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.82rem] font-medium text-muted-foreground">
            {profiles.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-9 items-center gap-2 rounded-sm transition-colors hover:text-primary">
                <Icon aria-hidden="true" className="size-4" />{label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="relative mx-auto w-full max-w-[28rem] md:mt-8">
          <div className="mx-auto max-w-[16rem] md:max-w-none">
            <Portrait />
          </div>
          <p className="mt-14 flex items-center justify-center gap-2 text-sm font-medium tracking-tight text-muted-foreground md:mt-[5.4rem]">
            <MapPin aria-hidden="true" className="size-4 text-primary" /> Based in Phuket, Thailand
          </p>
        </Reveal>
      </SectionContainer>
    </div>
  )
}
