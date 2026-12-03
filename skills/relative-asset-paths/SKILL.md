---
name: relative-asset-paths
description: Use when adding or modifying images, static assets, internal links, or content in this Astro project so paths remain compatible with GitHub Pages subpaths.
---

# Relative Asset Paths

Keep every local asset, internal route, and content reference deployment-safe. This project is served from the GitHub Pages subpath `/guider_portfolio/`, so never assume that the site is hosted at the domain root.

## Rules

- Never use root-relative local paths such as `/image.webp`, `/logo.svg`, `/assets/file`, or `href="/ruta/"`.
- Never put an absolute local filesystem path in source code, content, documentation examples, or configuration references. Use repository-relative paths such as `src/assets/photo.webp`.
- External URLs such as `https://example.com` are allowed when the resource is intentionally external.
- Prefer importing assets managed by Astro from `src/assets`:

  ```astro
  ---
  import portrait from '../assets/about/portrait.png';
  ---

  <img src={portrait.src} alt="Description of the portrait" />
  ```

- For files in `public`, build the URL from `import.meta.env.BASE_URL`:

  ```astro
  ---
  const baseUrl = import.meta.env.BASE_URL;
  ---

  <img src={`${baseUrl}logo.svg`} alt="" />
  ```

- Build internal links from `import.meta.env.BASE_URL`; do not hardcode `/` or the repository name in components:

  ```astro
  <a href={`${baseUrl}acerca-de-mi/`}>Acerca de mí</a>
  ```

- Keep `astro.config.mjs` as the single source of truth for `site` and `base`.
- Preserve the existing asset format and transparency unless the task explicitly requests a conversion.
- Every newly added image must have meaningful `alt` text, or `alt=""` when it is purely decorative.
- Keep code comments in English.

## Validation

After changing paths, run the project checks and inspect the generated `dist` files. Confirm that generated CSS, images, favicon, and internal links include the configured base path. Search source files for accidental root-relative references:

```powershell
rg -n 'src=["'"']/|href=["'"']/|url\(["'"']?/' src public
```

Do not flag intentional external URLs or the `base` declaration itself. Run `npm run check` before completing the change.
