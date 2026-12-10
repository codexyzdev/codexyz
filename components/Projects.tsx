"use client"
import Image from "next/image"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { texts, Lang } from "@/lib/texts"
import { projects, ProjectItem } from "@/lib/projects"
import ScrollReveal from "@/components/ScrollReveal"

type ProjectsProps = {
  lang: Lang
  onOpen: (project: ProjectItem) => void
  id?: string
}

function getHostname(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return null
  }
}

export default function Projects({ lang, onOpen, id }: ProjectsProps) {
  const t = texts[lang]

  if (projects.length === 0) {
    return (
      <section id={id} className="section-padding cv-auto scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <p className="text-sm font-medium text-primary mb-4">
              {t.projects}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              {t.projectsDesc}
            </h2>
            <p className="mt-6 text-muted-foreground">
              {lang === "en" ? "Projects coming soon." : "Próximamente proyectos."}
            </p>
          </ScrollReveal>
        </div>
      </section>
    )
  }

  const featured = projects.find((p) => p.featured) ?? projects[0]
  const rest = projects.filter((p) => p.name !== featured?.name)
  const featuredHost = getHostname(featured?.href)

  return (
    <section id={id} className="section-padding cv-auto scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary mb-4">
            {t.projects}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {t.projectsDesc}
          </h2>
        </ScrollReveal>

        {/* Featured Project */}
        {featured && (
          <ScrollReveal delayMs={100}>
            <button
              type="button"
              onClick={() => onOpen(featured)}
              className="mt-12 w-full text-left group focus-ring rounded-2xl"
            >
              <div className="rounded-2xl overflow-hidden bg-card border border-border transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:-translate-y-1">
                {/* Browser Frame */}
                <div className="bg-muted/60 pt-3 px-3 sm:pt-5 sm:px-5 border-b border-border">
                  <div className="rounded-t-xl overflow-hidden border border-b-0 border-border bg-background shadow-sm">
                    <div className="flex items-center gap-2 px-3.5 py-2 border-b border-border bg-muted/40">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-border" />
                        <span className="h-2.5 w-2.5 rounded-full bg-border" />
                        <span className="h-2.5 w-2.5 rounded-full bg-border" />
                      </div>
                      {featuredHost && (
                        <span className="ml-2 text-[11px] font-mono text-muted-foreground truncate">
                          {featuredHost}
                        </span>
                      )}
                    </div>
                    <div className="relative w-full aspect-[16/9] bg-muted overflow-hidden">
                      {featured.srcMobile && (
                        <Image
                          src={featured.srcMobile}
                          alt={featured.description?.[lang] || featured.name}
                          fill
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:hidden"
                          sizes="100vw"
                          priority
                        />
                      )}
                      <Image
                        src={featured.src}
                        alt={featured.description?.[lang] || featured.name}
                        fill
                        className={`object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${featured.srcMobile ? "hidden sm:block" : ""}`}
                        sizes="(max-width: 768px) 100vw, 1100px"
                        priority
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <span className="badge">{lang === "en" ? "Featured" : "Destacado"}</span>
                    {featured.year && <span>{featured.year}</span>}
                  </div>

                  <h3 className="text-2xl md:text-3xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {featured.name}
                  </h3>

                  <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">
                    {featured.description?.[lang]}
                  </p>

                  {featured.impact?.[lang] && (
                    <p className="mt-3 text-sm text-foreground/85 leading-relaxed max-w-3xl border-l-2 border-primary pl-3">
                      {featured.impact[lang]}
                    </p>
                  )}

                  {featured.technologies && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {featured.technologies.map((tech) => (
                        <span key={tech} className="badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {lang === "en" ? "View case details" : "Ver detalles del proyecto"}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </button>
          </ScrollReveal>
        )}

        {/* Project Grid */}
        {rest.length > 0 && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p, index) => {
              const isPortrait = p.src.includes("mobile")
              const host = getHostname(p.href)
              const extraTechCount =
                p.technologies && p.technologies.length > 3
                  ? p.technologies.length - 3
                  : 0

              return (
                <ScrollReveal key={p.name} delayMs={120 + index * 50}>
                  <button
                    type="button"
                    onClick={() => onOpen(p)}
                    className="w-full h-full text-left group focus-ring rounded-2xl"
                  >
                    <div className="rounded-2xl overflow-hidden bg-card border border-border transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
                      {isPortrait ? (
                        <div className="relative h-52 bg-gradient-to-b from-muted/80 to-muted/30 border-b border-border overflow-hidden">
                          <Image
                            src={p.src}
                            alt={p.description?.[lang] || p.name}
                            fill
                            className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </div>
                      ) : (
                        <div className="bg-muted/60 pt-3 px-3 border-b border-border">
                          <div className="rounded-t-lg overflow-hidden border border-b-0 border-border bg-background">
                            <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-border bg-muted/40">
                              <span className="h-2 w-2 rounded-full bg-border" aria-hidden="true" />
                              <span className="h-2 w-2 rounded-full bg-border" aria-hidden="true" />
                              <span className="h-2 w-2 rounded-full bg-border" aria-hidden="true" />
                              {host && (
                                <span className="ml-1.5 text-[10px] font-mono text-muted-foreground truncate">
                                  {host}
                                </span>
                              )}
                            </div>
                            <div className="relative h-40 bg-muted overflow-hidden">
                              <Image
                                src={p.src}
                                alt={p.description?.[lang] || p.name}
                                fill
                                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {p.name}
                            </h3>
                            {p.year && (
                              <span className="text-xs text-muted-foreground">
                                {p.year}
                              </span>
                            )}
                          </div>
                          {p.href && (
                            <ExternalLink
                              className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        {p.description?.[lang] && (
                          <p className="mt-2.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                            {p.description[lang]}
                          </p>
                        )}

                        {p.technologies && (
                          <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                            {p.technologies.slice(0, 3).map((tech) => (
                              <span key={tech} className="badge text-[11px]">
                                {tech}
                              </span>
                            ))}
                            {extraTechCount > 0 && (
                              <span className="badge text-[11px]">
                                +{extraTechCount}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </ScrollReveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
