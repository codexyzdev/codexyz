export type Lang = "en" | "es"

export const texts = {
  en: {
    portfolio: "Portfolio",
    heroTitle: "Alejandro Baez",
    heroDesc: "Full‑stack web developer",
    heroSubtitle: "",
    contactMe: "Start a project",
    seeProjects: "See my work",
    aboutMe: "About me",
    aboutDesc:
      "I build custom web applications that help businesses and entrepreneurs scale.",
    aboutDetail:
      "I turn your vision into digital products: robust, secure platforms designed to deliver the best user experience. I handle the technology and development so you can focus on growing your business.",
    services: "Services",
    servicesTitle: "What I can build for you",
    servicesDesc:
      "From MVPs to production-ready platforms, focused on speed, reliability, and clean architecture.",
    stackTitle: "Core stack",
    projects: "Projects",
    projectsDesc: "Web apps, custom platforms, and technical experiments.",
    contact: "Contact",
    contactDesc:
      "Send me a message and I'll get back to you as soon as possible.",
    contactSub: "Let's build something great together.",
    name: "Name",
    email: "Email",
    message: "Message",
    sendGmail: "Send message",
    sending: "Sending...",
    contactSuccessTitle: "Message sent!",
    contactSuccessDesc:
      "Thanks for reaching out. I'll reply to your email as soon as possible.",
    contactSendAnother: "Send another message",
    contactErrorGeneric:
      "Could not send the message right now. Please try again or contact me directly via Email or WhatsApp.",
    contactErrorRateLimit:
      "Too many messages sent recently. Please wait a few minutes and try again.",
    contactErrorNotConfigured:
      "Direct email delivery isn't configured yet. You can reach me right away via Email or WhatsApp below.",
    langToggle: "ES / EN",
    // Form validation
    required: "This field is required",
    invalidEmail: "Please enter a valid email address",
    messageTooShort: "Message must be at least 10 characters",
    messageTooLong: "Message must be under 2000 characters",
    characterCount: "characters",
    // Accessibility
    skipToContent: "Skip to main content",
    closeModal: "Close modal",
    openInNewTab: "Opens in new tab",
    previousProject: "Previous project",
    nextProject: "Next project",
    // Loading states
    loading: "Loading...",
  },
  es: {
    portfolio: "Portafolio",
    heroTitle: "Alejandro Baez",
    heroDesc: "Desarrollador web full‑stack",
    heroSubtitle: "",
    contactMe: "Iniciar proyecto",
    seeProjects: "Ver mi trabajo",
    aboutMe: "Sobre mí",
    aboutDesc:
      "Desarrollo aplicaciones web a medida que ayudan a empresas y emprendedores a escalar su negocio.",
    aboutDetail:
      "Transformo tus ideas en productos digitales: plataformas robustas, seguras y diseñadas para ofrecer la mejor experiencia a tus usuarios. Yo me encargo de la tecnología y el desarrollo para que te enfoques en hacer crecer tu negocio.",
    services: "Servicios",
    servicesTitle: "Cómo puedo ayudarte",
    servicesDesc:
      "Desde MVPs hasta plataformas en producción, con foco en velocidad, confiabilidad y arquitectura limpia.",
    stackTitle: "Stack principal",
    projects: "Proyectos",
    projectsDesc: "Aplicaciones web, plataformas a medida y desarrollo experimental.",
    contact: "Contacto",
    contactDesc:
      "Envíame un mensaje y te respondo lo antes posible.",
    contactSub: "Construyamos algo genial juntos.",
    name: "Nombre",
    email: "Email",
    message: "Mensaje",
    sendGmail: "Enviar mensaje",
    sending: "Enviando...",
    contactSuccessTitle: "¡Mensaje enviado!",
    contactSuccessDesc:
      "Gracias por escribir. Te responderé a tu correo lo antes posible.",
    contactSendAnother: "Enviar otro mensaje",
    contactErrorGeneric:
      "No se pudo enviar el mensaje en este momento. Intenta de nuevo o escríbeme directo por Email o WhatsApp.",
    contactErrorRateLimit:
      "Enviaste demasiados mensajes recientemente. Espera unos minutos e intenta de nuevo.",
    contactErrorNotConfigured:
      "El envío directo aún no está configurado en el servidor. Puedes escribirme de inmediato por Email o WhatsApp abajo.",
    langToggle: "ES / EN",
    // Form validation
    required: "Este campo es obligatorio",
    invalidEmail: "Por favor ingresa un email válido",
    messageTooShort: "El mensaje debe tener al menos 10 caracteres",
    messageTooLong: "El mensaje no puede superar los 2000 caracteres",
    characterCount: "caracteres",
    // Accessibility
    skipToContent: "Saltar al contenido principal",
    closeModal: "Cerrar modal",
    openInNewTab: "Abre en nueva pestaña",
    previousProject: "Proyecto anterior",
    nextProject: "Siguiente proyecto",
    // Loading states
    loading: "Cargando...",
  },
} as const

export type Texts = typeof texts
