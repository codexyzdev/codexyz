import { NextRequest, NextResponse } from "next/server"
import { CONTACT, SITE } from "@/lib/constants"
import { isValidEmail } from "@/lib/utils"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5

const ipRequests = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  )

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps)
    return true
  }

  timestamps.push(now)
  ipRequests.set(ip, timestamps)
  return false
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

type ContactPayload = {
  name?: unknown
  email?: unknown
  message?: unknown
  lang?: unknown
  website?: unknown // Honeypot field
}

export async function POST(request: NextRequest) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON" },
      { status: 400 }
    )
  }

  // Silently accept honeypot submissions from bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const forwardedFor = request.headers.get("x-forwarded-for")
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, code: "RATE_LIMITED" },
      { status: 429 }
    )
  }

  const name = typeof body.name === "string" ? body.name.trim() : ""
  const email = typeof body.email === "string" ? body.email.trim() : ""
  const message = typeof body.message === "string" ? body.message.trim() : ""
  const lang = body.lang === "en" ? "en" : "es"

  if (
    name.length === 0 ||
    name.length > 120 ||
    !isValidEmail(email) ||
    email.length > 254 ||
    message.length < 10 ||
    message.length > 2000
  ) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR" },
      { status: 400 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (!resendApiKey) {
    return NextResponse.json(
      { ok: false, code: "NOT_CONFIGURED" },
      { status: 503 }
    )
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || `${SITE.NAME} <onboarding@resend.dev>`
  const toEmail = process.env.CONTACT_TO_EMAIL || CONTACT.EMAIL

  const subject =
    lang === "en"
      ? `New project inquiry from ${name}`
      : `Nueva consulta de proyecto de ${name}`

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0a0a0a;">
      <h2 style="margin-bottom: 16px;">${escapeHtml(subject)}</h2>
      <p style="margin: 0 0 8px;"><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      <div style="padding: 16px; background: #f5f5f5; border-radius: 12px; white-space: pre-wrap; line-height: 1.6;">
        ${escapeHtml(message)}
      </div>
      <p style="margin-top: 20px; font-size: 12px; color: #737373;">
        Enviado desde ${SITE.URL} (${lang.toUpperCase()})
      </p>
    </div>
  `

  const text = `${subject}\n\nNombre: ${name}\nEmail: ${email}\n\n${message}\n\nEnviado desde ${SITE.URL}`

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
        text,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text().catch(() => "")
      console.error("Resend API error:", res.status, errorText)
      return NextResponse.json(
        { ok: false, code: "PROVIDER_ERROR" },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Contact route error:", err)
    return NextResponse.json(
      { ok: false, code: "SERVER_ERROR" },
      { status: 500 }
    )
  }
}
