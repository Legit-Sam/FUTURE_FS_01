Update these values in config/site.ts:
- email: your email address
- social.github / social.linkedin / social.twitter: your profile links

Optional (server-side email sending):
- Add RESEND_API_KEY and CONTACT_TO environment variables on your deployment to enable /api/contact to send emails.
- Without them, the contact form gracefully falls back to opening your email client with a pre-filled message (mailto).
