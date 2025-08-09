import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { projects } from "@/lib/data"

function ProjectCard({
  title,
  description,
  image,
  tech,
  demo,
  repo,
}: {
  title: string
  description: string
  image: string
  tech: string[]
  demo?: string
  repo?: string
}) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-800">
              {t}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        {demo && (
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
            <a href={demo} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          </Button>
        )}
        {repo && (
          <Button asChild variant="outline">
            <a href={repo} target="_blank" rel="noreferrer">
              Source
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

export function Projects() {
  return (
    <section id="projects" className="border-t bg-white">
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
        <p className="mt-2 text-muted-foreground">
          Selected work across AI tools, dashboards, e‑commerce, and real-time apps.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard
              key={p.title}
              title={p.title}
              description={p.description}
              image={p.image}
              tech={p.tech}
              demo={p.demo}
              repo={p.repo}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
