import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { CareerTimeline } from "@/components/career-timeline"
import { ContactSection } from "@/components/contact-section"

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <CareerTimeline />
      <ContactSection />
    </>
  )
}
