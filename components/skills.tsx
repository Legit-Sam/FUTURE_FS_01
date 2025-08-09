import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cpu, Code2, Braces, Database, Boxes, LinkIcon, Wallet, Sparkles } from "lucide-react"

const skills = [
  {
    category: "Core Languages",
    icon: Code2,
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Python (basic–intermediate)"],
  },
  {
    category: "Frontend",
    icon: Braces,
    items: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend & Databases",
    icon: Database,
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Tools & Platforms",
    icon: Boxes,
    items: ["Sanity (CMS)", "Stripe", "Paystack", "Convex", "REST APIs & Webhooks"],
  },
  {
    category: "Focus Areas",
    icon: Sparkles,
    items: ["AI applications", "Blockchain/Web3 basics", "Responsive design", "Clean UI/UX", "API-first architecture"],
  },
  {
    category: "Integration & Infra",
    icon: LinkIcon,
    items: ["API integrations", "Third-party services", "Deployment workflows"],
  },
  {
    category: "Mindset",
    icon: Cpu,
    items: ["Full-stack development", "Performance", "Accessibility", "Testing & iteration"],
  },
  {
    category: "Payments & Web3",
    icon: Wallet,
    items: ["Stripe", "Paystack", "Web3 basics"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="border-t bg-white">
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Skills & Expertise</h2>
        <p className="mt-2 text-muted-foreground">
          A selection of technologies and domains I work with across the stack.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <Card key={group.category}>
              <CardHeader className="flex flex-row items-center gap-3">
                <group.icon className="h-5 w-5 text-emerald-600" aria-hidden />
                <CardTitle className="text-base">{group.category}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="secondary" className="bg-emerald-50 text-emerald-800 hover:bg-emerald-100">
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
