import { ArrowUpRight, BadgeCheck, ChevronDown } from "lucide-react"

import { type Credential } from "@/data/credentials"

export function CredentialCard({
  credential,
  compact = false,
}: {
  credential: Credential
  compact?: boolean
}) {
  return (
    <aside aria-label={`${credential.title} credential`} className="overflow-hidden rounded-2xl border border-primary/20 bg-primary/5">
      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/15 bg-background/70 text-primary">
            <BadgeCheck aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-primary">NUS digital credential</p>
            <p className="mt-1 text-sm font-semibold leading-6">{credential.title}</p>
            <p className="text-xs leading-5 text-muted-foreground">{credential.issuer}</p>
          </div>
        </div>
        {!compact ? <p className="mt-4 text-sm leading-6 text-muted-foreground">{credential.description}</p> : null}
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          Issued <time dateTime={credential.issuedOn}>{credential.issuedLabel}</time> · No expiry
        </p>
        <a href={credential.url} target="_blank" rel="noopener noreferrer" className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          View NUS certificate
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      {!compact ? (
        <details className="group border-t border-primary/15">
          <summary className="focus-ring flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-xs font-semibold sm:px-6 [&::-webkit-details-marker]:hidden">
            Skills & knowledge on this credential
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <ul className="flex flex-wrap gap-2" aria-label="Issuer-listed skills and knowledge">
              {credential.skills.map((skill) => (
                <li key={skill} className="rounded-lg border border-border/70 bg-background/65 px-2.5 py-1.5 text-xs leading-5 text-foreground/85">{skill}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Learning areas recorded by the issuer through programme participation.</p>
          </div>
        </details>
      ) : null}
    </aside>
  )
}
