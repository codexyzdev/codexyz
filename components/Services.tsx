"use client"
import { Layers, Smartphone, Workflow } from "lucide-react"
import { texts, Lang } from "@/lib/texts"
import ScrollReveal from "@/components/ScrollReveal"

type ServicesProps = {
  lang: Lang
  id?: string
}

const SERVICES = {
  en: [
    {
      icon: Layers,
      title: "Web Apps & SaaS",
      description:
        "Fast, responsive full-stack platforms built with Next.js, React, and TypeScript—engineered for clarity, security, and maintainability.",
    },
    {
      icon: Smartphone,
      title: "Offline-First PWAs",
      description:
        "Installable web apps with custom service workers, IndexedDB sync, and native-like responsiveness on mobile and desktop.",
    },
    {
      icon: Workflow,
      title: "Custom Systems & Integrations",
      description:
        "Multi-tenant business dashboards, role-based access, PDF generation, and automated workflows with WhatsApp, Firebase, and cloud APIs.",
    },
  ],
  es: [
    {
      icon: Layers,
      title: "Aplicaciones Web y SaaS",
      description:
        "Plataformas full-stack rápidas y responsivas con Next.js, React y TypeScript, diseñadas para ser claras, seguras y fáciles de escalar.",
    },
    {
      icon: Smartphone,
      title: "PWAs Offline-First",
      description:
        "Aplicaciones instalables con service workers a medida, sincronización en IndexedDB y experiencia fluida en móvil y escritorio.",
    },
    {
      icon: Workflow,
      title: "Sistemas a Medida e Integraciones",
      description:
        "Paneles empresariales multi-tenant, control de roles, generación de PDFs y flujos automatizados con WhatsApp, Firebase y APIs cloud.",
    },
  ],
} as const

const STACK_GROUPS = {
  en: [
    {
      label: "Frontend",
      items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Radix UI"],
    },
    {
      label: "Backend & Data",
      items: ["Firebase", "Firestore", "Cloud Functions", "NextAuth.js", "REST APIs"],
    },
    {
      label: "Architecture",
      items: ["PWA / Service Workers", "IndexedDB", "Multi-tenant", "React-PDF", "Vercel"],
    },
  ],
  es: [
    {
      label: "Frontend",
      items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Radix UI"],
    },
    {
      label: "Backend y Datos",
      items: ["Firebase", "Firestore", "Cloud Functions", "NextAuth.js", "APIs REST"],
    },
    {
      label: "Arquitectura",
      items: ["PWA / Service Workers", "IndexedDB", "Multi-tenant", "React-PDF", "Vercel"],
    },
  ],
} as const

export default function Services({ lang, id }: ServicesProps) {
  const t = texts[lang]
  const items = SERVICES[lang]
  const stackGroups = STACK_GROUPS[lang]

  return (
    <section id={id} className="section-padding cv-auto scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary mb-4">
            {t.services}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {t.servicesTitle}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed">
            {t.servicesDesc}
          </p>
        </ScrollReveal>

        {/* Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((service, index) => {
            const Icon = service.icon
            return (
              <ScrollReveal key={service.title} delayMs={80 + index * 60}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 md:p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Curated Core Stack */}
        <ScrollReveal delayMs={200}>
          <div className="mt-12 rounded-2xl border border-border bg-card/60 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-5">
              {t.stackTitle}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stackGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span key={tech} className="badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
