# Codexyz.dev — Portafolio de Alejandro Baez

Portafolio personal construido con **Next.js 16**, **React 19**, **TypeScript** y **Tailwind CSS 4**.

- Sitio en producción: [codexyz.dev](https://codexyz.dev)

## Características

- **Bilingüe (ES / EN)** con detección automática del navegador y persistencia en `localStorage`.
- **Modo claro / oscuro** sin destello inicial (FOUC) y respetando `prefers-color-scheme`.
- **Accesibilidad y animaciones**: `prefers-reduced-motion`, foco atrapado en modales/menús, navegación por teclado (`Escape`, `←`, `→`) y enlace *Saltar al contenido principal*.
- **Formulario de contacto real** mediante Route Handler (`/api/contact`) con validación en servidor, honeypot anti-spam, rate limiting por IP e integración con [Resend](https://resend.com).
- **SEO completo**: metadatos OpenGraph/Twitter, JSON-LD (`Person`), `sitemap.xml`, `robots.txt` y cabeceras de seguridad en `next.config.ts`.

## Desarrollo local

```bash
# Instalar dependencias
pnpm install

# Copiar variables de entorno (opcional para probar el envío de correo)
cp .env.example .env.local

# Iniciar servidor de desarrollo
pnpm dev
```

## Variables de entorno

Ver [.env.example](./.env.example):

- `RESEND_API_KEY`: API key de Resend para enviar mensajes desde `/api/contact`.
- `CONTACT_FROM_EMAIL` *(opcional)*: remitente verificado en Resend.
- `CONTACT_TO_EMAIL` *(opcional)*: correo destino (por defecto usa `CONTACT.EMAIL` en `lib/constants.ts`).

## Scripts

```bash
pnpm dev    # Servidor de desarrollo
pnpm lint   # ESLint
pnpm build  # Build de producción
pnpm start  # Servidor de producción
```
