# Bitácora de Altura

Portfolio de expediciones, bitácora de viajes y base editorial para la guía de montaña. La homepage implementa el frame MVP `01 — Homepage | Desktop 1440` del archivo de Figma “Bitácora de Altura — Adventure Portfolio & Travel Journal”.

## Stack

- Astro 7 con generación estática.
- TypeScript estricto.
- Tailwind CSS 4 mediante `@tailwindcss/vite`.
- Markdown y MDX mediante `@astrojs/mdx`.
- Astro Content Collections con Zod.
- GitHub Pages mediante GitHub Actions.

## Estructura

```text
/
├── .github/workflows/deploy.yml
├── public/
├── src/
│   ├── assets/mountain-illustration.svg
│   ├── components/
│   ├── content/expeditions/
│   ├── content/journal/
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro
│   ├── styles/global.css
│   └── content.config.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

El sitio legacy que vivía previamente en este directorio fue reemplazado como se solicitó. La carpeta hermana `dev_portfolio` permanece intacta.

## Comandos

Ejecuta los comandos desde `guider_portfolio`:

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias. |
| `npm run dev` | Inicia el servidor local. |
| `npx astro dev --background` | Inicia Astro en modo background. |
| `npm run check` | Ejecuta validación TypeScript y build estático. |
| `npm run build` | Genera el sitio estático en `dist/`. |
| `npm run preview` | Sirve localmente el build de producción. |

## Despliegue

El workflow `.github/workflows/deploy.yml` construye `dist/` y lo publica con GitHub Pages. No se ha hardcodeado una URL de repositorio, dominio personalizado ni valor `site`. Después de conectar el repositorio, selecciona **GitHub Actions** como fuente de Pages en la configuración del repositorio.

No se requieren variables de entorno en esta fase. Un dominio personalizado futuro se puede añadir desde GitHub Pages sin cambiar la homepage.
