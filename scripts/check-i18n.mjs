import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const output = resolve('dist');
const base = process.env.TEST_BASE ?? '/';
const origin = 'https://bitacoradealtura.josechay.com';
const pairs = [
  ['', 'en/'],
  ['acerca-de-mi/', 'en/about/'],
  ['galeria/', 'en/gallery/'],
  ['expediciones/acatenango/', 'en/expeditions/acatenango/'],
  ['bitacora/nevado-del-tolima/', 'en/journal/nevado-del-tolima/'],
  ['404.html', 'en/404/'],
];

function outputFile(pathname) {
  assert.ok(pathname.startsWith(base), `Missing deployment base: ${pathname}`);
  const relative = decodeURIComponent(pathname.slice(base.length));
  return join(output, (!relative || relative.endsWith('/')) ? `${relative}index.html` : relative);
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]?.replaceAll('&amp;', '&');
}

for (const [spanish, english] of pairs) {
  for (const [path, language, target, targetLanguage] of [
    [spanish, 'es', english, 'en'],
    [english, 'en', spanish, 'es'],
  ]) {
    const html = readFileSync(outputFile(`${base}${path}`), 'utf8');
    assert.match(html, new RegExp(`<html lang="${language}"`), `Wrong language: ${path}`);
    assert.match(html, /<title>[^<]+<\/title>/, `Missing title: ${path}`);
    const switches = [...html.matchAll(/<a\b[^>]*data-language-switch[^>]*>[\s\S]*?<\/a>/g)].map(([tag]) => tag);
    assert.equal(switches.length, 1, `Expected one language switch: ${path}`);
    assert.equal(attribute(switches[0], 'href'), `${base}${target}`, `Wrong alternate: ${path}`);
    assert.equal(attribute(switches[0], 'hreflang'), targetLanguage);
    assert.match(switches[0], new RegExp(`>${targetLanguage.toUpperCase()}<`));
    assert.match(switches[0], /<svg[^>]*aria-hidden="true"/);
    const alternates = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/g)].map(([tag]) => tag);
    assert.equal(alternates.length, 2, `Missing hreflang: ${path}`);
    assert.equal(attribute(alternates.find((tag) => attribute(tag, 'hreflang') === targetLanguage), 'href'), `${origin}${base}${target}`);
    if (language === 'en') {
      assert.doesNotMatch(html, /EXPEDICIONES DESTACADAS|LEER HISTORIA|VOLVER ARRIBA|Navegación principal|Fuentes:|¿Qué/);
    }
  }
}

function* htmlFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (path.endsWith('.html')) yield path;
  }
}

let pageCount = 0;
for (const file of htmlFiles(output)) {
  const html = readFileSync(file, 'utf8');
  pageCount++;
  for (const [tag] of html.matchAll(/<(?:a|img|link|script)\b[^>]*>/g)) {
    const href = attribute(tag, 'href') ?? attribute(tag, 'src');
    if (!href || href.startsWith('#') || /^(https?:|data:|mailto:)/.test(href)) continue;
    const url = new URL(href, origin);
    assert.ok(existsSync(outputFile(url.pathname)), `Broken local resource: ${href} in ${file}`);
    if (url.hash && url.hash !== '#') {
      const target = readFileSync(outputFile(url.pathname), 'utf8');
      assert.ok(target.includes(`id="${url.hash.slice(1)}"`), `Broken anchor: ${href}`);
    }
  }
}

for (const path of ['expediciones/acatenango/', 'en/expeditions/acatenango/']) {
  const html = readFileSync(outputFile(`${base}${path}`), 'utf8');
  const photos = [...html.matchAll(/<figure class="expedition-photo expedition-photo--(left|right)"/g)].map((match) => match[1]);
  assert.deepEqual(photos, ['left', 'right', 'left']);
  assert.match(html, /<iframe[^>]+title="[^"]+"[^>]+google\.com\/maps/);
}

console.log(`Verified ${pageCount} pages: ES/EN switches, translated UI, hreflang, photos, map and deployment-safe local links.`);
