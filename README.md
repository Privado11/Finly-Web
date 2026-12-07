# Finly — sitio web

Página de presentación de **Finly**, la app Android de finanzas personales que registra tus movimientos a partir de las notificaciones de tus bancos.

## Stack

- **React 19 + TypeScript**, empaquetado con **Vite**
- **Tailwind CSS v4** (tokens en `src/index.css`)
- **shadcn/ui** (estilo new-york) sobre **Radix UI**: `button`, `card`, `accordion`, `tabs`, `sheet`, `input`, `chart`
- **Motion** para el escenario de captura (aviso → Finly decide → libreta) y las transiciones
- **Recharts** para los gráficos (con el `ChartContainer` de shadcn)
- **Lucide** para los íconos
- Fuentes **Fraunces** e **Inter** servidas desde el propio sitio (Fontsource), sin depender de Google Fonts

## Comandos

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # compila TypeScript y genera dist/
npm run preview   # sirve dist/ para revisarlo
npm run lint      # oxlint
```

`dist/` es un sitio estático: se puede subir tal cual a Netlify, Vercel, Cloudflare Pages o GitHub Pages. `base: './'` en `vite.config.ts` hace que funcione también dentro de una subcarpeta.

## Diseño

El plan de diseño (paleta, tipografía, layout, principios y la revisión contra lo genérico) está en [`docs/DESIGN.md`](docs/DESIGN.md).

## Estructura

```
src/
  index.css                 Tokens de marca (los mismos de la app) mapeados a las variables de shadcn
  App.tsx                   Orden de las secciones; los gráficos se cargan aparte (lazy)
  lib/
    content.ts              Textos de preguntas, datos de ejemplo y DOWNLOAD_URL
    quick-parse.ts          Intérprete de juguete para la demo de entrada rápida
    icons.ts                Íconos y tonos de categoría
    utils.ts                cn() y formato de pesos colombianos
  components/
    ui/                     Componentes shadcn/ui
    finly-ui.tsx            Logo, botón de descarga, secciones y la fila de libreta (LedgerRow)
    sections/               Una sección de la página por archivo
```

## Antes de publicar

1. **Enlace de descarga:** cambia `DOWNLOAD_URL` en `src/lib/content.ts` por el enlace real del APK (por ejemplo, la página de releases de GitHub).
2. **Datos de ejemplo:** los gráficos y movimientos son ilustrativos y así lo dice la página. Si los cambias, edita `src/lib/content.ts`.
3. **Imagen para compartir:** si quieres vista previa al compartir el enlace en WhatsApp o redes, agrega una imagen `og:image` en `index.html`.

## Accesibilidad y rendimiento

- Navegable con teclado, con foco visible y enlace "Saltar al contenido".
- Respeta "reducir movimiento" del sistema: el escenario de captura se muestra quieto.
- Los gráficos tienen descripción para lectores de pantalla.
- El escenario de captura solo se anima mientras está en pantalla.
