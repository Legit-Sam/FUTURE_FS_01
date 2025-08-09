import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-emerald-50 to-white" aria-label="Hero">
      <div className="container mx-auto grid gap-8 px-4 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-emerald-700">
            {siteConfig.location} • {siteConfig.nationality}
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{siteConfig.name}</h1>
          <p className="mt-3 text-lg font-medium text-emerald-700">Full-Stack Developer & AI Innovator</p>
          <p className="mt-4 max-w-prose text-muted-foreground">
            I build impactful solutions across AI, blockchain, and web technologies—focused on clean UI/UX, API-first
            architecture, and real-world impact in Nigeria and globally.
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
              <a href="#projects">View My Work</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
        <div className="relative">
          <img
            src="/modern-developer-workspace-abstract.png"
            alt="Abstract representation of a modern developer workspace"
            className="w-full rounded-lg border shadow-sm"
          />
        </div>
      </div>
    </section>
  )
}
