"use client"
import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Sun, Moon, Menu, X } from "lucide-react"
import { texts, Lang } from "@/lib/texts"
import { cn } from "@/lib/utils"
import Logo from "@/components/logo"

type HeaderProps = {
  lang: Lang
  theme: "light" | "dark"
  onToggleTheme: () => void
  onToggleLang: () => void
}

const SECTION_IDS = ["sobre-mi", "servicios", "proyectos", "contacto"] as const
type SectionId = (typeof SECTION_IDS)[number]

export default function Header({
  lang,
  theme,
  onToggleTheme,
  onToggleLang,
}: HeaderProps) {
  const t = texts[lang]
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const navItems: { id: SectionId; label: string }[] = [
    { id: "sobre-mi", label: t.aboutMe },
    { id: "servicios", label: t.services },
    { id: "proyectos", label: t.projects },
    { id: "contacto", label: t.contact },
  ]

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId)
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))

    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection(null)
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const trapMenuFocus = useCallback((e: KeyboardEvent) => {
    if (e.key !== "Tab" || !menuRef.current) return

    const focusable = menuRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
    if (!isMobileMenuOpen) return

    function handleKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsMobileMenuOpen(false)
      trapMenuFocus(e)
    }

    document.addEventListener("keydown", handleKeydown)
    return () => document.removeEventListener("keydown", handleKeydown)
  }, [isMobileMenuOpen, trapMenuFocus])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
              setIsMobileMenuOpen(false)
            }}
            className="flex items-center gap-2 focus-ring rounded-full"
            aria-label={lang === "en" ? "Scroll to top" : "Volver al inicio"}
          >
            <Logo
              width={120}
              height={40}
              className="h-6 w-auto"
              aria-label="Codexyz.dev logo"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={lang === "en" ? "Primary navigation" : "Navegación principal"}
            className="hidden sm:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors rounded-full focus-ring",
                    isActive
                      ? "text-foreground bg-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark"
                  ? lang === "en"
                    ? "Switch to light mode"
                    : "Cambiar a modo claro"
                  : lang === "en"
                    ? "Switch to dark mode"
                    : "Cambiar a modo oscuro"
              }
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full hidden sm:flex"
              onClick={onToggleLang}
              aria-label={lang === "en" ? "Cambiar a Español" : "Switch to English"}
            >
              <span className="text-xs font-medium">{lang === "en" ? "ES" : "EN"}</span>
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full sm:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={
                isMobileMenuOpen
                  ? lang === "en"
                    ? "Close menu"
                    : "Cerrar menú"
                  : lang === "en"
                    ? "Open menu"
                    : "Abrir menú"
              }
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div ref={menuRef} className="sm:hidden border-t border-border bg-background">
          <nav
            aria-label={lang === "en" ? "Mobile navigation" : "Navegación móvil"}
            className="flex flex-col p-2 gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 text-sm font-medium transition-colors rounded-xl text-left focus-ring",
                    isActive
                      ? "text-foreground bg-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
            <div className="h-px bg-border my-1" />
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false)
                onToggleLang()
              }}
              className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-xl hover:bg-muted text-left"
            >
              {lang === "en" ? "Español" : "English"}
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
