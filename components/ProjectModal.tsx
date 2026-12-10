"use client"
import Image from "next/image"
import { useEffect, useRef, useCallback } from "react"
import { animate } from "animejs"
import { safeDuration } from "@/lib/utils"
import { ProjectItem } from "@/lib/projects"
import { texts, Lang } from "@/lib/texts"
import {
  ExternalLink,
  X,
  Calendar,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Github,
  Sparkles,
} from "lucide-react"

type ProjectModalProps = {
  project: ProjectItem | null
  projects: ProjectItem[]
  lang: Lang
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
}

export default function ProjectModal({
  project,
  projects,
  lang,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const t = texts[lang]
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  const currentIndex = project
    ? projects.findIndex((p) => p.name === project.name)
    : -1
  const hasMultiple = projects.length > 1 && currentIndex !== -1

  const goPrevious = useCallback(() => {
    if (!hasMultiple) return
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length
    onSelectProject(projects[prevIndex])
  }, [currentIndex, hasMultiple, onSelectProject, projects])

  const goNext = useCallback(() => {
    if (!hasMultiple) return
    const nextIndex = (currentIndex + 1) % projects.length
    onSelectProject(projects[nextIndex])
  }, [currentIndex, hasMultiple, onSelectProject, projects])

  const trapFocus = useCallback((e: KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input:not([disabled]), select, [tabindex]:not([tabindex="-1"])'
    )
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault()
        last.focus()
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }, [])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    if (dialogRef.current) {
      animate(dialogRef.current, {
        opacity: [0, 1],
        scale: [0.98, 1],
        ease: "outQuad",
        duration: safeDuration(220),
      })
    }
    closeBtnRef.current?.focus()

    function handleKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") goPrevious()
      if (e.key === "ArrowRight") goNext()
      trapFocus(e)
    }
    document.addEventListener("keydown", handleKeydown)

    return () => {
      document.removeEventListener("keydown", handleKeydown)
      document.body.style.overflow = prevOverflow
    }
  }, [project, onClose, goPrevious, goNext, trapFocus])

  if (!project) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        aria-label={t.closeModal}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative w-full max-w-5xl max-h-[calc(100svh-2rem)] overflow-hidden rounded-3xl border border-border bg-background shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        ref={dialogRef}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h3
                id="project-dialog-title"
                className="text-lg sm:text-xl font-semibold text-foreground"
              >
                {project.name}
              </h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
                {project.role?.[lang] && (
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.role[lang]}
                  </span>
                )}
                {project.year && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.year}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {lang === "en" ? "Code" : "Código"}
                </a>
              )}
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  {lang === "en" ? "View Live" : "Ver en vivo"}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <button
                ref={closeBtnRef}
                type="button"
                className="inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-ring"
                onClick={onClose}
                aria-label={t.closeModal}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {(project.href || project.repoUrl) && (
            <div className="sm:hidden mt-3 flex flex-wrap items-center gap-2">
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  {lang === "en" ? "View Live" : "Ver en vivo"}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {lang === "en" ? "Code" : "Código"}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr]">
            {/* Image */}
            <div className="relative bg-muted/50">
              <div className="relative h-64 sm:h-80 lg:h-[500px]">
                {project.srcMobile && (
                  <Image
                    src={project.srcMobile}
                    alt={project.description?.[lang] || project.name}
                    fill
                    className="object-contain p-4 sm:hidden"
                    sizes="100vw"
                    priority
                  />
                )}
                <Image
                  src={project.src}
                  alt={project.description?.[lang] || project.name}
                  fill
                  className={`object-contain p-4 ${project.srcMobile ? "hidden sm:block" : ""}`}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              </div>
            </div>

            {/* Details */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Description */}
              {project.description?.[lang] && (
                <p className="text-base text-muted-foreground leading-relaxed">
                  {project.description[lang]}
                </p>
              )}

              {/* Impact */}
              {project.impact?.[lang] && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === "en" ? "Key Impact" : "Impacto clave"}
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {project.impact[lang]}
                  </p>
                </div>
              )}

              {/* Technologies */}
              {!!project.technologies?.length && (
                <div>
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
                    {lang === "en" ? "Technologies" : "Tecnologías"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {!!project.highlights?.[lang]?.length && (
                <div>
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
                    {lang === "en" ? "Key Features" : "Funcionalidades clave"}
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights[lang].map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm text-muted-foreground"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        {hasMultiple && (
          <div className="shrink-0 border-t border-border px-4 py-3 sm:px-6 flex items-center justify-between bg-card/50">
            <button
              type="button"
              onClick={goPrevious}
              aria-label={t.previousProject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.previousProject}</span>
            </button>

            <span className="text-xs font-mono text-muted-foreground tabular-nums">
              {currentIndex + 1} / {projects.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label={t.nextProject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-ring"
            >
              <span className="hidden sm:inline">{t.nextProject}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
