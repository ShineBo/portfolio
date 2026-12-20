import { Reveal } from "@/components/motion/reveal"

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="eyebrow-line mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {eyebrow}
        </p>
      ) : null}

      <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-7">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
