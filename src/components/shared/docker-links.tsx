import { ArrowUpRight, Container } from "lucide-react"

export function DockerLinks({ images }: { images: string[] }) {
  return (
    <div className="mt-6 border-t border-border pt-5">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Container aria-hidden="true" className="size-4 text-primary" /> Docker Hub images
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        {images.map((name) => (
          <li key={name}>
            <a
              href={`https://hub.docker.com/r/shinebo/${name}`}
              target="_blank" rel="noreferrer"
              className="focus-ring inline-flex min-h-9 items-center gap-1 font-mono text-xs text-primary hover:underline"
            >
              {name} <ArrowUpRight aria-hidden="true" className="size-3" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
