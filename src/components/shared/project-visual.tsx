import Image from "next/image"
import {
  ArrowDown, BedDouble, Bird, Boxes, Clapperboard, CloudSun, CodeXml,
  Coffee, Database, Fan, Film, Flower2, Footprints, Globe2, Heart, Hotel,
  IdCard, KeyRound, Monitor, NotebookText, ShoppingBag, Soup, Thermometer,
  type LucideIcon,
} from "lucide-react"

import type { Project } from "@/data/projects"
import { cn } from "@/lib/utils"

type ProjectVisualProps = {
  project: Project
  className?: string
  label?: boolean
}

// The previews scale with their card, including when the archive changes column count.
function ShopPreview() {
  return (
    <div className="bg-[#fafaf7] text-[#273e33]">
      <div className="flex h-[6.8cqw] items-center gap-[3cqw] px-[3cqw] text-[1.55cqw]">
        <div className="mr-auto flex items-center gap-[.75cqw] text-[2.65cqw] tracking-tighter">
          <Flower2 className="size-[3.4cqw] rounded-full bg-[#285943] p-[.55cqw] text-white" />
          <span><strong>simple</strong>shop<span className="text-[#ab7859]">.</span></span>
        </div>
        <span>The collection</span>
        <span>My orders</span>
        <ShoppingBag className="size-[2.4cqw]" />
      </div>
      <div className="relative flex h-[34cqw] items-center overflow-hidden bg-[#edf0e5]">
        <div className="relative z-10 pl-[4cqw]">
          <div className="text-[1.25cqw] font-semibold tracking-[.14em]">SMALL FINDS, EVERYDAY JOY</div>
          <div className="my-[2.4cqw] font-serif text-[5.15cqw] leading-[1.05] tracking-[-.045em]">
            Make room for<br /><em className="text-[#53664a]">the little things.</em>
          </div>
          <div className="inline-flex items-center gap-[1cqw] rounded-full bg-[#285943] px-[2cqw] py-[1.1cqw] text-[1.45cqw] text-white">
            Find your favorites <ArrowDown className="size-[1.5cqw]" />
          </div>
        </div>
        <Image
          src="/images/projects/desk-scene.svg"
          width={650}
          height={460}
          alt=""
          className="absolute right-0 w-[57%]"
        />
      </div>
    </div>
  )
}

function BrowserPreview({ shop, detail }: { shop: boolean; detail: boolean }) {
  return (
    <div className={cn(
      "absolute inset-0",
      shop
        ? "bg-linear-to-br from-[#f8edda] via-[#e4dac6] to-[#aeb69b] dark:from-[#807866] dark:via-[#625e52] dark:to-[#344739]"
        : "bg-linear-to-br from-[#d1f0f0] via-[#abd8de] to-[#6395af] dark:from-[#386373] dark:via-[#2d5265] dark:to-[#1d324c]"
    )}>
      <div className="absolute inset-x-[8%] top-[10%] overflow-hidden rounded-t-[2cqw] bg-white shadow-[0_2cqw_6cqw_-1cqw_#16223755] ring-1 ring-black/5 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:-translate-y-[1cqw]">
        <div className="flex h-[4cqw] items-center gap-[.65cqw] border-b border-black/5 bg-[#f4f5f6] pl-[1.8cqw]">
          <span className="size-[1cqw] rounded-full bg-[#f68d7d]" />
          <span className="size-[1cqw] rounded-full bg-[#edbd5e]" />
          <span className="size-[1cqw] rounded-full bg-[#6ac49e]" />
        </div>
        {shop ? <ShopPreview /> : (
          <Image
            src="/images/projects/cloudspace-desktop.png"
            width={1440}
            height={1292}
            sizes={detail ? "(min-width: 960px) 760px, 84vw" : "(min-width: 1440px) 520px, (min-width: 768px) 42vw, 84vw"}
            alt=""
            className="h-auto w-full"
          />
        )}
      </div>
    </div>
  )
}

function RealEstateCover() {
  return (
    <div className="absolute inset-0 bg-linear-to-tr from-[#122453] to-[#305eb8] text-white">
      <div className="absolute top-[31%] left-[9%]">
        <div className="text-[9cqw] leading-none font-bold tracking-tighter">REMS</div>
        <div className="mt-[1.8cqw] text-[2.6cqw] text-blue-100">Real estate management</div>
      </div>
      <svg viewBox="0 0 400 200" className="absolute inset-0 size-full" fill="none">
        <circle cx="314" cy="128" r="97" fill="#8dcaff" opacity=".15" />
        <circle cx="314" cy="128" r="112" stroke="#8dcaff" opacity=".35" />
        <path d="M250 200V62L315 33V200" fill="#dceeff" />
        <path d="M315 33L363 60V200H315Z" fill="#77a6dd" />
        <path d="M205 200V134L267 110L302 130V200Z" fill="#93c5fd" />
        <path d="M205 200V134L267 110V200Z" fill="#f1f7ff" />
        <g strokeWidth="6">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((floor) => (
            <g key={floor} transform={`translate(0 ${floor * 19})`}>
              {floor < 3 && <path d="M257 70L309 48" stroke="#3869a8" />}
              <path d="M322 49L357 69" stroke="#25487f" />
              {floor < 4 && <path d="M211 142L261 123M274 125L296 138" stroke="#437abe" />}
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

function MessagingCover() {
  return (
    <div className="absolute inset-0 bg-linear-to-br from-[#122e43] to-[#124347] text-white">
      <svg className="absolute inset-0 size-full" viewBox="0 0 400 200" fill="none" stroke="#7de2d4" strokeWidth="2">
        <path d="M70 100H180Q201 100 201 78V70Q201 50 221 50H264M178 100Q201 100 201 122V130Q201 150 221 150H264" />
        <circle cx="140" cy="100" r="5" fill="#adf2e7" />
        <circle cx="226" cy="50" r="4" fill="#adf2e7" />
        <circle cx="226" cy="150" r="4" fill="#adf2e7" />
      </svg>
      <div className="absolute top-1/2 left-[9%] flex -translate-y-1/2 flex-col items-center gap-[1cqw] rounded-[3cqw] bg-teal-100 px-[4cqw] py-[3cqw] text-[3cqw] font-semibold text-teal-950">
        <Thermometer className="size-[6cqw]" />Sensor
      </div>
      <div className="absolute top-1/2 left-[40%] -translate-y-1/2 rounded-full border border-teal-300/60 bg-[#102c39] px-[3cqw] py-[1.7cqw] font-mono text-[2.8cqw]">fanout</div>
      <div className="absolute inset-y-0 right-[8%] grid w-[28%] items-center text-[3cqw] font-medium">
        <div className="flex items-center gap-[2cqw] rounded-[2cqw] bg-white p-[3cqw] text-slate-800"><Monitor className="size-[4cqw]" />Display</div>
        <div className="flex items-center gap-[2cqw] rounded-[2cqw] bg-white p-[3cqw] text-slate-800"><NotebookText className="size-[4cqw]" />Log</div>
      </div>
    </div>
  )
}

function CounterCover() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3cqw] bg-linear-to-br from-[#fae4d8] to-[#e89d90] text-[#542b32]">
      <div className="flex items-center gap-[1.6cqw] font-mono text-[3cqw] font-semibold">
        <Database className="size-[3.6cqw]" /> INCR hits
      </div>
      <div className="flex gap-[1.1cqw] font-mono text-[11cqw] leading-none font-medium text-white">
        {["0", "0", "0", "4", "2"].map((digit, index) => (
          <span key={index} className="relative rounded-[1.4cqw] bg-[#352e38] px-[2.6cqw] py-[2.8cqw] shadow-lg after:absolute after:inset-x-0 after:top-1/2 after:border-t after:border-black/50 last:bg-[#bb4438]">
            {digit}
          </span>
        ))}
      </div>
    </div>
  )
}

function MatchingCover() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[5cqw] bg-linear-to-tr from-[#41294f] via-[#813965] to-[#bc617e] text-white">
      <svg viewBox="0 0 400 200" className="absolute inset-0 size-full" fill="none" stroke="white" opacity=".23">
        <ellipse cx="180" cy="100" rx="174" ry="83" transform="rotate(-22 180 100)" />
        <ellipse cx="220" cy="100" rx="174" ry="83" transform="rotate(22 220 100)" />
      </svg>
      <div className="relative flex -space-x-[6cqw]">
        <Heart className="size-[16cqw] -rotate-12 fill-pink-300 text-pink-300" />
        <Heart className="size-[16cqw] rotate-12 fill-rose-100 text-rose-100 mix-blend-screen" />
      </div>
      <div className="relative text-[10cqw] font-semibold tracking-tighter">Cupidy</div>
    </div>
  )
}

type Study = [symbol: LucideIcon, name: string, palette: string]
const studies: Record<string, Study> = {
  "portfolio-website": [CodeXml, "Shine Bo Bo", "from-blue-950 to-blue-600"],
  "movie-recommendation-system": [Clapperboard, "Movie matches", "from-indigo-950 to-indigo-500"],
  "lap-flower-classifier": [Flower2, "Flower classifier", "from-emerald-900 to-teal-600"],
  "iot-project": [Fan, "Smart HVAC", "from-sky-900 to-cyan-600"],
  "lap-portfolio-builder-platform": [IdCard, "Portfolio builder", "from-slate-800 to-indigo-500"],
  "mini-cafe-pos-system": [Coffee, "Mini Cafe", "from-stone-800 to-amber-700"],
  "inventory-management-system": [Boxes, "Inventory", "from-purple-950 to-violet-600"],
  "hotel-administration-system": [Hotel, "Hotel admin", "from-teal-950 to-teal-700"],
  "country-search": [Globe2, "Country search", "from-sky-950 to-blue-600"],
  "noodle-town": [Soup, "Noodle Town", "from-rose-950 to-orange-600"],
  "movie-browser": [Film, "Movie browser", "from-slate-950 to-slate-600"],
  "weather-app": [CloudSun, "Forecast", "from-blue-900 to-sky-500"],
  "login-registration-full-stack-app": [KeyRound, "Authentication", "from-indigo-950 to-blue-800"],
  "nike-website-ui-clone": [Footprints, "Footwear study", "from-zinc-950 to-zinc-600"],
  "java-flappy-bird": [Bird, "Flappy Bird", "from-teal-950 to-cyan-600"],
  "java-gui-project": [BedDouble, "Hotel booking", "from-slate-900 to-emerald-700"],
}

function StudyCover({ project, label }: ProjectVisualProps) {
  const [Icon, title, palette] = studies[project.slug] ?? [CodeXml, project.title, "from-slate-950 to-blue-800"]
  return (
    <div className={cn("absolute inset-0 flex items-center bg-linear-to-bl px-[9%] text-white", palette)}>
      <div className="relative z-10 max-w-[66%]">
        {label && <div className="mb-[1cqw] font-mono text-[2.65cqw] font-medium tracking-wide opacity-85">{project.techStack[0]} / {project.year}</div>}
        <div className="text-[6.7cqw] leading-[1.03] font-semibold tracking-[-.045em]">{title}</div>
      </div>
      <div className="absolute -right-[8%] grid size-[53%] -rotate-12 place-items-center">
        <div className="absolute aspect-square w-full rounded-full border border-white/25 bg-white/5 ring-[5cqw] ring-white/5" />
        <Icon strokeWidth={1.25} className="relative size-[23cqw] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:rotate-12" />
      </div>
    </div>
  )
}

export function ProjectVisual({ project, className, label = true }: ProjectVisualProps) {
  function cover() {
    switch (project.slug) {
      case "cloud-storage":
      case "simple-shop":
        return <BrowserPreview shop={project.slug === "simple-shop"} detail={!label} />
      case "rems-full-stack-system":
        return <RealEstateCover />
      case "cupidy":
        return <MatchingCover />
      case "temperature-notifications":
        return <MessagingCover />
      case "redis-visit-counter":
        return <CounterCover />
      default:
        return <StudyCover project={project} label={label} />
    }
  }

  return (
    <div aria-hidden="true" className={cn("@container relative isolate aspect-[2/1] w-full shrink-0 overflow-hidden", className)}>
      {cover()}
    </div>
  )
}
