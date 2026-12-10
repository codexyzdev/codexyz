import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4 text-center max-w-md">
        <span className="badge font-mono">404</span>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Página no encontrada
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          La ruta que buscas no existe o fue movida. Puedes volver al inicio para explorar el portafolio.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors focus-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
