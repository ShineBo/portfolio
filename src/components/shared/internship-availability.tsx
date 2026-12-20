import { CalendarDays, CalendarPlus, GraduationCap } from "lucide-react"

import { careerAvailability } from "@/data/career"
import { cn } from "@/lib/utils"

const milestoneIcons = {
  early: CalendarPlus,
  curriculum: CalendarDays,
  graduation: GraduationCap,
}

type InternshipAvailabilityProps = {
  compact?: boolean
  inverse?: boolean
  className?: string
  id?: string
}

export function InternshipAvailability({
  compact = false,
  inverse = false,
  className,
  id,
}: InternshipAvailabilityProps) {
  return (
    <section
      id={id}
      aria-label="Cooperative Education availability and study timeline"
      className={cn(
        "scroll-mt-28",
        !compact && "rounded-3xl border border-border/70 bg-secondary/35 p-6 sm:p-8",
        className,
      )}
    >
      {!compact && (
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Availability</p>
          <h2 className="mt-3 text-2xl font-bold tracking-[-0.035em] sm:text-3xl">When I can start</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{careerAvailability.introduction}</p>
        </div>
      )}

      <dl className={cn("grid gap-4", compact ? "sm:grid-cols-3 sm:gap-6" : "lg:grid-cols-3")}>
        {careerAvailability.milestones.map((milestone) => {
          const Icon = milestoneIcons[milestone.id]

          return (
            <div
              key={milestone.id}
              className={cn(
                "min-w-0",
                compact ? "border-l-2 pl-4" : "rounded-2xl border bg-background/70 p-5",
                inverse ? "border-background/20" : "border-border/70",
                milestone.id === "curriculum" && (inverse ? "border-background/55" : "border-primary/35"),
              )}
            >
              <dt className={cn("flex items-center gap-2 text-xs font-bold", inverse ? "text-background/80" : "text-primary")}>
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                {milestone.timing}
              </dt>
              <dd className="mt-2">
                <p className={cn("text-sm font-semibold", inverse && "text-background")}>{milestone.title}</p>
                <p className={cn("mt-1 text-xs leading-5", inverse ? "text-background/65" : "text-muted-foreground", !compact && "mt-3 text-sm leading-6")}>
                  {compact ? milestone.shortDescription : milestone.description}
                </p>
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
