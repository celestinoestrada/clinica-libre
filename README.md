# Clínica Libre — Experiencia inmersiva

Landing cinematográfica para **Clínica Libre** — centro integral de transformación humana y recuperación. Estética editorial inspirada en wellness premium (referencia visual: [Balancia](https://balancia.vamtam.com/)), sin clonar plantilla.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **GSAP** + ScrollTrigger + `@gsap/react`
- **Lenis** smooth scroll
- **Framer Motion** (secciones complementarias)
- **React Three Fiber** (partículas atmosféricas en hero)

## Arquitectura

```
src/
├── app/                    # Layout, estilos globales, página
├── components/
│   ├── providers/          # Lenis, cursor, app shell
│   ├── experience/         # Loader, grain, canvas WebGL
│   ├── layout/             # Navegación
│   ├── sections/           # Secciones narrativas
│   └── ui/                 # Botones magnéticos, titulares
├── hooks/                  # Mouse, reduced motion, magnetic
└── lib/
    ├── animations/         # GSAP, Lenis proxy, timelines
    └── constants.ts        # Tokens de diseño
```

## Motion system

| Capa | Responsabilidad |
|------|-----------------|
| Lenis | Scroll suave + inercia |
| ScrollTrigger | Pinning, scrub, parallax, horizontal scroll |
| useGSAP | Cleanup automático en React |
| Framer Motion | Micro-interacciones puntuales |

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Accesibilidad

- `prefers-reduced-motion`: desactiva Lenis, cursor custom y animaciones pesadas
- Focus visible con outline dorado
- Semántica HTML (`section`, `aria-label`, landmarks)

## Contenido e imágenes

- Copy y mapeo de fotos: `src/lib/content/clinica-libre.ts`
- Brief original: `public/clinica_libre_cursor_content_brief.md`
- Guía de assets: `public/images/ASSETS.md`
- Fotos en `public/*.jpg`; placeholder descriptivo en galería para consultorio privado

## Personalización

- Marca y contacto: `src/lib/constants.ts`
- Paleta: `globals.css` + tokens Tailwind
- Secciones: `src/components/sections/`

## Producción

```bash
npm run build
npm start
```

Optimiza imágenes reales sustituyendo gradientes en `HorizontalGallery` por assets en `/public`.
