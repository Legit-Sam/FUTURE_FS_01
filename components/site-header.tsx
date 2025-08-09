"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Career" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-emerald-600" aria-hidden />
          <span className="text-sm font-semibold tracking-tight">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {siteConfig.social.github && (
            <Button variant="ghost" size="icon" asChild aria-label="GitHub">
              <a href={siteConfig.social.github} target="_blank" rel="noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
          )}
          {siteConfig.social.linkedin && (
            <Button variant="ghost" size="icon" asChild aria-label="LinkedIn">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          )}
          {siteConfig.social.twitter && (
            <Button variant="ghost" size="icon" asChild aria-label="Twitter / X">
              <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
          )}
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
            <a href="#projects">View My Work</a>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      <div id="mobile-menu" className={cn("md:hidden", open ? "block" : "hidden")}>
        <nav className="container mx-auto flex flex-col gap-2 px-4 pb-4" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded px-3 py-2 text-sm hover:bg-muted"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 pt-2">
            {siteConfig.social.github && (
              <Button variant="outline" size="sm" asChild>
                <a href={siteConfig.social.github} target="_blank" rel="noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
            )}
            {siteConfig.social.linkedin && (
              <Button variant="outline" size="sm" asChild>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            )}
            {siteConfig.social.twitter && (
              <Button variant="outline" size="sm" asChild>
                <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer">
                  <Twitter className="mr-2 h-4 w-4" />X
                </a>
              </Button>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
