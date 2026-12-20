import { Reveal } from "@/components/motion/reveal"
import { SectionContainer } from "@/components/shared/section-container"

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <div className="intro-surface relative overflow-hidden">
      <SectionContainer className="py-11 sm:py-14 lg:py-16">
        <Reveal className="max-w-4xl">
          <p className="eyebrow-line mb-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">{eyebrow}</p>
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.052em] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-7">{description}</p>
          {children ? <div className="mt-6">{children}</div> : null}
        </Reveal>
      </SectionContainer>
    </div>
  )
}
