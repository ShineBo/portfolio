"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, FileText, Files, Menu, X } from "lucide-react"
import { Dialog } from "radix-ui"

import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Activities", href: "/activities" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)")
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <a
        href="#main-content"
        className="focus-ring fixed top-3 left-5 z-[70] -translate-y-24 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label={`${siteConfig.name} — home`} onClick={() => setMenuOpen(false)} className="focus-ring group flex shrink-0 items-center gap-3 rounded-full">
          <span className="grid size-9 place-items-center rounded-full bg-foreground text-xs font-bold tracking-tight text-background transition-transform duration-300 group-hover:rotate-6">
            SB
          </span>
          <span className="hidden text-sm font-semibold tracking-[-0.02em] sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center rounded-full border border-border/70 bg-card/70 p-1 shadow-sm backdrop-blur lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href === "/projects" && pathname.startsWith("/projects/"))

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-ring rounded-full px-3.5 py-2 text-[0.78rem] font-medium transition-colors",
                  active
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" className="hidden sm:inline-flex" aria-label="Choose resume or CV">
                Resume / CV
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 p-2">
              {Object.values(siteConfig.documents).map((document, index) => {
                const Icon = index === 0 ? FileText : Files

                return (
                  <DropdownMenuItem key={document.href} asChild className="p-0">
                    <a
                      href={document.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-start gap-3 rounded-md px-3 py-3"
                    >
                      <Icon className="mt-0.5 size-4 text-primary" />
                      <span className="min-w-0">
                        <span className="block font-semibold">{document.label}</span>
                        <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                          {document.description}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-0.5 ml-auto size-3.5 text-muted-foreground" />
                    </a>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
              <Dialog.Content className="fixed inset-0 z-[61] flex h-dvh flex-col bg-background/95 outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-top-2 data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0">
                <div className="flex h-18 shrink-0 items-center justify-between border-b border-border/60 px-5 sm:px-8">
                  <div>
                    <Dialog.Title className="text-sm font-semibold tracking-tight">
                      {siteConfig.name}
                    </Dialog.Title>
                    <Dialog.Description className="text-xs text-muted-foreground">
                      Explore the portfolio
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <Button variant="outline" size="icon" aria-label="Close navigation menu">
                      <X />
                    </Button>
                  </Dialog.Close>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8">
                  <nav className="mx-auto flex max-w-lg flex-col" aria-label="Mobile navigation">
                    {navItems.map((item) => {
                      const active = pathname === item.href || (item.href === "/projects" && pathname.startsWith("/projects/"))

                      return (
                        <Dialog.Close key={item.href} asChild>
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "focus-ring flex items-center justify-between rounded-sm border-b border-border/70 py-4 text-2xl font-semibold tracking-tight transition-colors",
                              active ? "text-primary" : "text-foreground hover:text-primary"
                            )}
                          >
                            {item.label}
                            <ArrowUpRight className="size-5" aria-hidden="true" />
                          </Link>
                        </Dialog.Close>
                      )
                    })}

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {Object.values(siteConfig.documents).map((document, index) => {
                        const Icon = index === 0 ? FileText : Files

                        return (
                          <Dialog.Close key={document.href} asChild>
                            <Button asChild size="lg" variant={index === 0 ? "default" : "outline"} className="w-full">
                              <a href={document.href} target="_blank" rel="noopener noreferrer">
                                <Icon />
                                {index === 0 ? "Open resume" : "Open full CV"}
                                <span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            </Button>
                          </Dialog.Close>
                        )
                      })}
                    </div>
                  </nav>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}
