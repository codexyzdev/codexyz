export type ProjectItem = {
  name: string
  src: string
  srcMobile?: string
  href?: string
  repoUrl?: string
  year?: number
  description?: {
    en: string
    es: string
  }
  impact?: {
    en: string
    es: string
  }
  role?: {
    en: string
    es: string
  }
  highlights?: {
    en: string[]
    es: string[]
  }
  technologies?: string[]
  featured?: boolean
}

export const projects: ProjectItem[] = [
  {
    name: "Finanzas Pro",
    src: "/finanzas-pro-desktop.png",
    // srcMobile: "/finanzas-pro-mobile.png",
    href: "https://finanzas-pro-by-codexyzdev.vercel.app/",
    year: 2025,
    description: {
      en: "Complete personal finance management app with aesthetic minimalist banking, designed for users in Latin America (USD, VES, COP). Deployed on Vercel.",
      es: "Aplicación web completa de gestión financiera personal, diseñada con estética bancaria minimalista y orientada a usuarios en Latinoamérica (USD, VES, COP). Desplegada en Vercel."
    },
    role: {
      en: "Full-stack development",
      es: "Desarrollo full-stack"
    },
    impact: {
      en: "Zero floating-point discrepancies across multi-currency balances (USD, VES, COP) with offline-ready PWA installation.",
      es: "Cero errores de redondeo en balances multimoneda (USD, VES, COP) con instalación PWA lista para uso diario."
    },
    highlights: {
      en: [
        "Dashboard with currency balances, overdue debt alerts, and active accounts summary",
        "Accounts (Zinli, Binance, PayPal, bank, cash) with atomic balance management via Firestore Transactions",
        "Transactions with cursor pagination, advanced filters, PDF and CSV export",
        "Debts with states (pending, partial, paid, overdue), partial payments, WhatsApp integration",
        "Monthly budgets by category with progress bars and overflow alerts",
        "Custom decimal arithmetic library operating in cents to avoid IEEE 754 floating point errors",
        "Complete PWA with service worker, iOS install instructions, and version injection",
      ],
      es: [
        "Dashboard con balances por moneda, alertas de deudas vencidas y resumen de cuentas activas",
        "Cuentas (Zinli, Binance, PayPal, banco, efectivo) con gestión de saldo atómica vía Firestore Transactions",
        "Movimientos con paginación por cursor, filtros avanzados, exportación a PDF y CSV",
        "Deudas con estados, abonos parciales, historial de pagos e integración con WhatsApp",
        "Presupuestos mensuales por categoría con barras de progreso y alertas de excedencia",
        "Librería custom de aritmética decimal que opera en centavos para evitar errores de punto flotante",
        "PWA completa con service worker, instrucciones de instalación iOS y versión inyectada en build",
      ]
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Firestore", "Vercel"],
    featured: true
  },
  {
    name: "Los Tiburones",
    src: "/los-tiburones-desktop.png",
    // srcMobile: "/los-tiburones-mobile.png",
    href: "https://los-tiburones-store.vercel.app/",
    year: 2024,
    description: {
      en: "Full-stack financial management system for credit stores with multi-tenant architecture. Each store operates with completely isolated data.",
      es: "Sistema full-stack de gestión financiera para tiendas de crédito con arquitectura multi-tenant. Cada tienda opera con datos completamente aislados."
    },
    role: {
      en: "Full-stack development",
      es: "Desarrollo full-stack"
    },
    impact: {
      en: "Automated credit installment tracking, PDF contracts, and WhatsApp collection reminders with full tenant data isolation.",
      es: "Automatización de cuotas, contratos en PDF y recordatorios de cobranza por WhatsApp con aislamiento total por tienda."
    },
    highlights: {
      en: [
        "Authentication with roles (admin/seller) and granular module permissions",
        "Financing system with automatic fee calculation and sequential payment application",
        "Collections with payment validation (cash, POS, mobile, Zelle) and risk classification",
        "Cash sales with step-by-step process, dynamic cart and PDF invoice generation",
        "Client management with ID validation, Google Maps geolocation and ID upload",
        "Inventory with stock control, entry/exit movements and PDF reports",
        "PDF generation (contracts, payment plans, invoices) using React-PDF",
        "WhatsApp integration for payment reminders and contracts",
        "Real-time dashboard with metrics and collection statistics",
        "Cloud Functions for processing overdue payments with scheduled tasks (cron)",
      ],
      es: [
        "Autenticación con roles (admin/vendedor) y permisos granulares por módulo",
        "Sistema de financiamiento con cálculo automático de cuotas y aplicación secuencial de pagos",
        "Cobranza con validación de pagos (efectivo, punto de venta, pago móvil, Zelle) y clasificación de riesgo",
        "Ventas al contado con proceso paso a paso, carrito dinámico y generación de facturas PDF",
        "Gestión de clientes con validación de cédula, geolocalización con Google Maps",
        "Inventario con control de stock, movimientos de entrada/salida y reportes PDF",
        "Generación de PDFs (contratos, planes de pago, facturas) usando React-PDF",
        "Integración con WhatsApp para recordatorios de cuotas y comprobantes de pago",
        "Dashboard con métricas en tiempo real y estadísticas de cobranza",
        "Cloud Functions para procesamiento de cuotas atrasadas con tareas programadas",
      ]
    },
    technologies: ["Next.js", "TypeScript", "Firebase", "Redux Toolkit", "Tailwind CSS", "Radix UI", "Vercel"],
  },
  {
    name: "Chess Clock",
    src: "/chess-clock-mobile.png",
    href: "https://chess-clock-by-codexyzdev.vercel.app/",
    repoUrl: "https://github.com/codexyzdev/chess-clock-by-codexyzdev",
    year: 2024,
    description: {
      en: "Two-player chess clock PWA with touch interface, offline mode, and complete end-to-end design. Players sit face-to-face with inverted panels.",
      es: "Reloj de ajedrez PWA para dos jugadores con interfaz táctil, modo offline y diseño completo de extremo a extremo. Jugadores sentados frente a frente con paneles invertidos."
    },
    role: {
      en: "Full-stack development",
      es: "Desarrollo full-stack"
    },
    impact: {
      en: "Works 100% offline with millisecond-accurate timing and zero external audio assets thanks to Web Audio synthesis.",
      es: "Funciona 100% sin conexión con precisión de milisegundos y sin archivos de audio externos gracias a síntesis Web Audio."
    },
    highlights: {
      en: [
        "High-precision timer with requestAnimationFrame and epoch calculation (Date.now())",
        "Turn change with synthesized audio feedback (triangular wave, no audio dependencies)",
        "Game state machine: initial → running → paused → finished with clean transitions",
        "Win conditions: time out (flag), resignation, draw, or restart",
        "Custom names and preset time controls (1, 3, 5, 10, 15, 30 min)",
        "Persistent game history with timestamps, names, time control and result",
        "Complete i18n in English and Spanish with pluralization and template interpolation",
        "PWA offline-first with custom service worker, MD5 hash cache busting and real-time update flow",
        "Dual persistence (localStorage synchronous + IndexedDB asynchronous) for offline data resilience",
        "Synthesized audio with Web Audio API (oscillator + gain envelope), eliminating sound files from bundle",
      ],
      es: [
        "Temporizador de alta precisión con requestAnimationFrame y cálculo por época (Date.now())",
        "Cambio de turno con feedback sonoro sintetizado en tiempo real (onda triangular, sin dependencias de audio)",
        "Máquina de estados del juego: inicial → corriendo → pausado → finalizado, con transiciones limpias",
        "Condiciones de victoria: tiempo agotado (flag), rendición, tablas o reinicio",
        "Nombres personalizados y controles de tiempo preestablecidos (1, 3, 5, 10, 15, 30 min)",
        "Historial de partidas persistente con timestamps, nombres, control de tiempo y resultado",
        "Internacionalización (i18n) completa en inglés y español, con pluralización e interpolación de plantillas",
        "PWA offline-first con service worker custom generado en build time y flujo de actualización en tiempo real",
        "Persistencia dual (localStorage síncrono + IndexedDB asíncrono) para resiliencia ante datos offline",
        "Audio sintetizado con Web Audio API (oscillator + gain envelope), eliminando archivos de sonido del bundle",
      ]
    },
    technologies: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "PWA", "Web Audio API", "IndexedDB", "Vercel"],
  },
  {
    name: "Ahorro Compartido 2026",
    src: "/ahorro-compartido-2026-desktop.png",
    srcMobile: "/ahorro-compartido-2026-mobile.png",
    href: "https://ahorro-compartido-2026.vercel.app/",
    repoUrl: "https://github.com/codexyzdev/Ahorro-Compartido-2026",
    year: 2025,
    description: {
      en: "Fullstack web app for couples to follow the '100 Envelopes Challenge', accumulating $5,050 in a year with modern design, fluid animations and cloud sync.",
      es: "Aplicación web fullstack para que parejas sigan juntas el 'Reto de los 100 Sobres', acumulando $5,050 en un año con diseño moderno, animaciones fluidas y sincronización en la nube."
    },
    role: {
      en: "Full-stack development",
      es: "Desarrollo full-stack"
    },
    impact: {
      en: "Zero-cost cloud sync using Google Drive as backend combined with instant offline localStorage persistence.",
      es: "Sincronización en la nube sin costo de servidor usando Google Drive como backend junto a persistencia offline instantánea."
    },
    highlights: {
      en: [
        "Smart deposit system that automatically distributes money across empty or partial envelopes",
        "Visual grid of 100 envelopes with responsive layout (5/8/10 columns) and celebration animations",
        "Particle effects system flying from input to affected envelopes with Framer Motion transitions",
        "Statistics panel with average per envelope, pending amount, efficiency percentage and remaining days",
        "Transaction history timeline grouping deposits by month with amounts and affected envelopes",
        "Couple customization with names and challenge purpose",
        "Google OAuth 2.0 with NextAuth.js v5 and Google Drive as backend for cloud sync",
        "Dual persistence: localStorage for offline + Google Drive for cross-device access",
      ],
      es: [
        "Sistema de depósito inteligente que distribuye automáticamente el dinero en sobres vacíos o parciales",
        "Cuadrícula visual de 100 sobres con layout responsivo y animaciones de celebración",
        "Sistema de partículas que vuelan desde el input hacia los sobres afectados con Framer Motion",
        "Panel de estadísticas con promedio por sobre, monto pendiente, eficiencia y días restantes",
        "Historial de transacciones agrupando depósitos por mes con montos y sobres afectados",
        "Personalización de pareja con nombres y propósito del reto",
        "Google OAuth 2.0 con NextAuth.js v5 y Google Drive como backend para sincronización en la nube",
        "Doble persistencia: localStorage para offline + Google Drive para acceso desde cualquier dispositivo",
      ]
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "NextAuth.js", "Google Drive API", "Vercel"],
  },
]
