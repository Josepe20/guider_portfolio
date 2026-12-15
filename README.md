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

El workflow `.github/workflows/deploy.yml` construye `dist/` y lo publica con GitHub Pages. En GitHub, configura `Settings > Pages > Build and deployment > GitHub Actions` como fuente de publicación. El workflow usa el `GITHUB_TOKEN` predeterminado, por lo que no necesitas crear `PAGES_TOKEN` mientras Pages ya esté habilitado.

No se debe guardar el token en el repositorio. Un dominio personalizado futuro se puede añadir desde GitHub Pages sin cambiar la homepage.

## Idiomas (ES / EN)

El sitio genera HTML estático en español (idioma predeterminado, sin prefijo) e inglés (prefijo `en/`). La configuración de Astro usa `src/i18n/config.ts`, y los enlaces se construyen con `getRelativeLocaleUrl` de `astro:i18n` para respetar el `base` de despliegue.

- `src/i18n/ui.ts`: diccionarios tipados para ambos idiomas. Incluyen navegación, portada, tarjetas, presentación, metadatos, mensajes de estado y textos de accesibilidad. Las claves del diccionario inglés deben coincidir con las del español.
- `src/i18n/routes.ts`: rutas equivalentes de páginas, detección del idioma desde la URL y enlaces de artículos por idioma.
- `src/components/LanguageSwitch.astro`: selector del navbar con icono SVG de traducción y la sigla del idioma de destino. Se muestra también en celular. Su enlace funciona sin JavaScript. El script conserva los parámetros de consulta y el fragmento de navegación.
- `src/components/pages/`: páginas compartidas que usan los diccionarios. El diseño y las fotografías se comparten entre idiomas.
- `src/content/expeditions/es/acatenango.mdx` y `src/content/expeditions/en/acatenango.mdx`: versiones independientes del artículo. Mantienen las tres fotos izquierda–derecha–izquierda, el mapa y las fuentes.
- `src/lib/content.ts`: enlaza las traducciones mediante `translationKey`, genera las rutas estáticas y rechaza rutas o traducciones duplicadas.

### Estado del idioma

La URL es la fuente de verdad. Pulsar EN abre la versión inglesa de la misma página y pulsar ES vuelve a la española. Los menús, tarjetas y enlaces de regreso mantienen ese idioma. Recargar, compartir enlaces y usar atrás/adelante conserva la selección. No se requiere un store global, cookies, almacenamiento local ni una API de traducción en tiempo de ejecución.

### Agregar un artículo o una traducción

1. Crear un archivo Markdown o MDX en la colección `expeditions` o `journal`, preferiblemente dentro de una carpeta `es` o `en`.
2. Incluir `title`, `description`, `publishedAt`, `locale`, `translationKey` y `slug`. Las expediciones requieren `location`; las bitácoras requieren `category` y admiten `status` (`published`, `draft` o `error`).
3. Usar el mismo `translationKey` en las versiones del mismo artículo. El `slug` puede traducirse y debe ser único por idioma dentro de cada colección. Los identificadores internos se derivan del archivo completo, para que dos idiomas puedan compartir el mismo slug sin sobrescribirse.
4. Redactar el contenido y los textos alternativos de las fotos en el idioma del archivo. Reutilizar los componentes de fotos, mapas y fuentes cuando corresponda.
5. Publicar la otra traducción cuando esté lista. Si falta una versión, no se ofrece un selector ni un `hreflang` que lleve a una página inexistente.
6. Ejecutar `npm run check`.

El artículo publicado permanece en `expediciones/acatenango/` y su traducción está en `en/expeditions/acatenango/`, siempre relativos al `base` configurado. La presentación usa `acerca-de-mi/` y `en/about/`; la galería, `galeria/` y `en/gallery/`. Se conservan las anclas existentes para que los enlaces compartidos sigan funcionando.

### Metadatos y errores

Cada página define su atributo `lang`, título, descripción, canonical y enlaces `hreflang` a las traducciones disponibles. El dominio canónico se toma exclusivamente de `astro.config.mjs`, configurado para el subdominio público de Bitácora de Altura.

GitHub Pages sirve un único archivo de error: `404.html`. Se genera en español y, cuando JavaScript detecta una ruta bajo el prefijo inglés, lleva al estado traducido `en/404/`. Sin JavaScript, el error genérico de GitHub Pages permanece en español. Las páginas normales y el selector de idioma funcionan sin JavaScript.

### Verificación

`npm run check` sincroniza Astro, valida TypeScript, compila y ejecuta `scripts/check-i18n.mjs`. Esta prueba verifica las parejas de páginas, el selector, los idiomas, los enlaces alternativos, los recursos locales, el mapa y el orden de las fotografías. El workflow `Check bilingual site` ejecuta estos controles en cada PR hacia `main`.

Para comprobar también el despliegue en un subdirectorio:

```sh
npx astro build --base /guider_portfolio/
TEST_BASE=/guider_portfolio/ npm run test:i18n
```
