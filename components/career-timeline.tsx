import { Calendar } from "lucide-react"
import { timeline } from "@/lib/data"

export function CareerTimeline() {
  return (
    <section id="journey" className="border-t bg-white">
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Career Journey</h2>
        <p className="mt-2 text-muted-foreground">
          Key milestones spanning my studies and software development journey.
        </p>

        <ol className="relative mt-8 space-y-8 border-l pl-6">
          {timeline.map((item, idx) => (
            <li key={idx} className="group">
              <span
                className="absolute -left-[9px] mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-600 bg-white"
                aria-hidden
              />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-4 w-4 text-emerald-700" aria-hidden />
                  <span>{item.when}</span>
                </div>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
