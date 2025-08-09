import { NextResponse } from "next/server"

type Payload = {
  name?: string
  email?: string
  message?: string
}

/**
 * Optional email sending via Resend.
 * Configure env: RESEND_API_KEY and CONTACT_TO (recipient email).
 * Without env, this route returns 501 and the client will fallback to mailto.
 */
export async function POST(req: Request) {
  try {
    const { name, email, message } = (await req.json()) as Payload

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY
    const CONTACT_TO = process.env.CONTACT_TO

    if (!RESEND_API_KEY || !CONTACT_TO) {
      return NextResponse.json(
        {
          error: "Email service not configured on server. Provide RESEND_API_KEY and CONTACT_TO env vars.",
        },
        { status: 501 },
      )
    }

    const { Resend } = await import("resend")
    const resend = new Resend(RESEND_API_KEY)

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: CONTACT_TO,
      reply_to: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: message,
    })

    return NextResponse.json({ ok: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Unexpected error" }, { status: 500 })
  }
}
