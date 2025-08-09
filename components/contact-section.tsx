"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { siteConfig } from "@/config/site"

export function ContactSection() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as {
      name?: string
      email?: string
      message?: string
    }

    if (!data.name || !data.email || !data.message) {
      toast({ title: "Missing fields", description: "Please fill all fields." })
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        toast({ title: "Message sent", description: "Thanks for reaching out!" })
        form.reset()
      } else if (res.status === 501) {
        // Fallback to mailto if server email is not configured.
        const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`)
        const body = encodeURIComponent(`${data.message}\n\nReply to: ${data.email}`)
        window.location.href = `mailto:${encodeURIComponent(siteConfig.email)}?subject=${subject}&body=${body}`
        toast({
          title: "Opening your email client",
          description: "Server email isn’t configured yet. We opened your default email app to send the message.",
        })
      } else {
        const payload = await res.json().catch(() => ({}))
        throw new Error(payload?.error || "Failed to send message")
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Something went wrong" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="border-t bg-white">
      <div className="container mx-auto grid gap-8 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Let&apos;s Connect</h2>
          <p className="mt-2 text-muted-foreground">
            Have a project, idea, or opportunity? I&apos;d love to hear from you. For now, this form will use a mailto:
            fallback unless email is configured on the server route.
          </p>
          <div className="mt-6 space-y-1 text-sm">
            <p>
              Email:{" "}
              <a className="text-emerald-700 underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </p>
            <p>Location: Nigeria</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4" aria-label="Contact form">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" placeholder="Your name" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="How can I help?" required rows={6} />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}>
                Email Directly
              </a>
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
