import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="border-t bg-white">
      <div className="container mx-auto grid gap-6 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">About Me</h2>
          <p className="mt-3 text-muted-foreground">
            I&apos;m a Software Developer currently based in Nigeria, passionate about building full-stack applications
            that solve real-world problems. I am pursuing a B.Sc. in Geology at Federal University Lokoja, Kogi State,
            Nigeria, while actively developing skills across the modern web stack and AI.
          </p>
          <p className="mt-3 text-muted-foreground">
            My approach is API-first, with a strong focus on responsive design, performance, and accessibility. I enjoy
            AI application development, blockchain/Web3 basics, UI/UX principles, geographic data visualization, and
            environmental sustainability solutions.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>At a Glance</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm">
            <div>
              <span className="font-medium">Current Location:</span> <span>Nigeria</span>
            </div>
            <div>
              <span className="font-medium">Occupation:</span> <span>Software Developer</span>
            </div>
            <div>
              <span className="font-medium">Education:</span>{" "}
              <span>B.Sc. Geology (in progress) — Federal University Lokoja</span>
            </div>
            <div>
              <span className="font-medium">Career Goals:</span>{" "}
              <span>
                Become a world-class full-stack engineer and AI innovator; build impactful AI and web solutions;
                contribute to open source; and deliver apps that help Nigeria and the world.
              </span>
            </div>
            <div>
              <span className="font-medium">Achievements:</span>{" "}
              <span>
                Built ThreadCraftAI; integrated multiple production APIs; delivered several full-stack projects;
                consistent 3MTT progress with weekly tasks.
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
