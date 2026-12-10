"use client"
import { texts, Lang } from "@/lib/texts"
import { useCallback, useState } from "react"
import { isValidEmail } from "@/lib/utils"
import { CONTACT } from "@/lib/constants"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/ScrollReveal"
import {
  Mail,
  MessageCircle,
  ArrowRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import { analytics } from "@/lib/analytics"

type ContactProps = {
  lang: Lang
  id?: string
}

type FormErrors = {
  name?: string
  email?: string
  message?: string
}

type SubmitStatus = "idle" | "submitting" | "success" | "error"

const MAX_MESSAGE_LENGTH = 2000

export default function Contact({ lang, id }: ContactProps) {
  const t = texts[lang]
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Set<string>>(new Set())
  const [messageLength, setMessageLength] = useState(0)
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [submitError, setSubmitError] = useState<string | null>(null)

  const waNumber = CONTACT.WHATSAPP.replace(/\D/g, "")
  const waText = encodeURIComponent(CONTACT.WHATSAPP_MESSAGE[lang])
  const waUrl = `https://wa.me/${waNumber}?text=${waText}`

  const validateField = useCallback(
    (name: string, value: string): string | undefined => {
      switch (name) {
        case "name":
          return value.trim().length === 0 ? t.required : undefined
        case "email":
          if (value.trim().length === 0) return t.required
          return !isValidEmail(value) ? t.invalidEmail : undefined
        case "message":
          if (value.trim().length === 0) return t.required
          if (value.trim().length < 10) return t.messageTooShort
          if (value.trim().length > MAX_MESSAGE_LENGTH) return t.messageTooLong
          return undefined
        default:
          return undefined
      }
    },
    [t]
  )

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setTouched((prev) => new Set(prev).add(name))
    const error = validateField(name, value)
    setErrors((prev) => ({ ...prev, [name]: error }))
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    if (name === "message") {
      setMessageLength(value.length)
    }
    if (status === "error") {
      setStatus("idle")
      setSubmitError(null)
    }
    if (touched.has(name)) {
      const error = validateField(name, value)
      setErrors((prev) => ({ ...prev, [name]: error }))
    }
  }

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      if (status === "submitting") return

      const form = e.currentTarget
      const fd = new FormData(form)
      const name = (fd.get("name")?.toString() ?? "").trim()
      const email = (fd.get("email")?.toString() ?? "").trim()
      const message = (fd.get("message")?.toString() ?? "").trim()
      const website = (fd.get("website")?.toString() ?? "").trim()

      const newErrors: FormErrors = {
        name: validateField("name", name),
        email: validateField("email", email),
        message: validateField("message", message),
      }

      if (newErrors.name || newErrors.email || newErrors.message) {
        setErrors(newErrors)
        setTouched(new Set(["name", "email", "message"]))
        return
      }

      setStatus("submitting")
      setSubmitError(null)

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, lang, website }),
        })

        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean
          code?: string
        }

        if (!res.ok || !data.ok) {
          setStatus("error")
          if (data.code === "RATE_LIMITED") {
            setSubmitError(t.contactErrorRateLimit)
          } else if (data.code === "NOT_CONFIGURED") {
            setSubmitError(t.contactErrorNotConfigured)
          } else {
            setSubmitError(t.contactErrorGeneric)
          }
          return
        }

        analytics.contactFormSubmit()
        form.reset()
        setErrors({})
        setTouched(new Set())
        setMessageLength(0)
        setStatus("success")
      } catch {
        setStatus("error")
        setSubmitError(t.contactErrorGeneric)
      }
    },
    [lang, status, t, validateField]
  )

  return (
    <section id={id} className="section-padding scroll-mt-16">
      <div className="max-w-xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary mb-4">
            {t.contact}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {t.contactSub}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {t.contactDesc}
          </p>
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-10 rounded-2xl border border-border bg-card p-8 text-center space-y-4"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                {t.contactSuccessTitle}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.contactSuccessDesc}
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-2 rounded-full px-6"
                onClick={() => setStatus("idle")}
              >
                {t.contactSendAnother}
              </Button>
            </div>
          ) : (
            <form className="mt-10 space-y-5" onSubmit={onSubmit} noValidate>
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  {t.name} <span className="text-destructive">*</span>
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  disabled={status === "submitting"}
                  className={`h-12 rounded-xl ${errors.name && touched.has("name") ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  placeholder={lang === "en" ? "Your name" : "Tu nombre"}
                  required
                  aria-required="true"
                  aria-invalid={
                    errors.name && touched.has("name") ? "true" : "false"
                  }
                  aria-describedby={
                    errors.name && touched.has("name") ? "error-name" : undefined
                  }
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.name && touched.has("name") && (
                  <p
                    id="error-name"
                    className="mt-1.5 text-sm text-destructive"
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  {t.email} <span className="text-destructive">*</span>
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  disabled={status === "submitting"}
                  className={`h-12 rounded-xl ${errors.email && touched.has("email") ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  placeholder="youremail@gmail.com"
                  required
                  aria-required="true"
                  aria-invalid={
                    errors.email && touched.has("email") ? "true" : "false"
                  }
                  aria-describedby={
                    errors.email && touched.has("email")
                      ? "error-email"
                      : undefined
                  }
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.email && touched.has("email") && (
                  <p
                    id="error-email"
                    className="mt-1.5 text-sm text-destructive"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground"
                  >
                    {t.message} <span className="text-destructive">*</span>
                  </label>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {messageLength}/{MAX_MESSAGE_LENGTH} {t.characterCount}
                  </span>
                </div>
                <Textarea
                  id="message"
                  name="message"
                  maxLength={MAX_MESSAGE_LENGTH}
                  disabled={status === "submitting"}
                  className={`rounded-xl min-h-[140px] ${errors.message && touched.has("message") ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  placeholder={
                    lang === "en"
                      ? "Tell me about your project"
                      : "Cuéntame sobre tu proyecto"
                  }
                  required
                  aria-required="true"
                  aria-invalid={
                    errors.message && touched.has("message") ? "true" : "false"
                  }
                  aria-describedby={
                    errors.message && touched.has("message")
                      ? "error-message"
                      : undefined
                  }
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.message && touched.has("message") && (
                  <p
                    id="error-message"
                    className="mt-1.5 text-sm text-destructive"
                    role="alert"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "error" && submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={status === "submitting"}
                className="w-full h-12 rounded-xl font-medium"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    {t.sending}
                  </>
                ) : (
                  <>
                    {t.sendGmail}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          )}
        </ScrollReveal>

        <ScrollReveal delayMs={200}>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href={`mailto:${CONTACT.EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
            <span className="text-border">·</span>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
