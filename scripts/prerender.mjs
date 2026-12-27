import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { getMetadata, locales, profile, renderPage, resumes, routePath, siteRoutes } from '../.prerender/prerender.js'

const output = resolve('dist')
const template = await readFile(resolve(output, 'index.html'), 'utf8')
const siteUrl = getSiteUrl(process.env.SITE_URL)
const absolute = (path) => siteUrl ? new URL(path, siteUrl).href : path

function getSiteUrl(value) {
  if (!value) return undefined
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.username || url.password || url.search || url.hash) {
    throw new Error('SITE_URL deve ser uma origem HTTPS, sem caminho, credenciais ou parâmetros.')
  }
  return url.origin
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function tag(attribute, key, value) {
  return `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`
}

function headFor(route) {
  const meta = getMetadata(route)
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    tag('name', 'description', meta.description),
  ]
  if (route.kind === 'not-found') return [...tags, tag('name', 'robots', 'noindex')].join('\n')

  const openGraph = {
    type: 'website',
    title: meta.title,
    description: meta.description,
    site_name: profile.name,
    image: absolute(meta.image),
    'image:width': '1200',
    'image:height': '630',
    'image:alt': meta.imageAlt,
    locale: meta.ogLocale,
    'locale:alternate': meta.alternateOgLocale,
  }
  if (siteUrl) {
    openGraph.url = absolute(routePath(route))
    tags.push(`<link rel="canonical" href="${escapeHtml(openGraph.url)}">`)
    for (const locale of [...locales, 'x-default']) {
      const href = absolute(routePath(route, locale === 'x-default' ? 'pt-BR' : locale))
      tags.push(`<link rel="alternate" hreflang="${locale}" href="${escapeHtml(href)}">`)
    }
  }
  for (const [key, value] of Object.entries(openGraph)) tags.push(tag('property', `og:${key}`, value))
  const twitter = { card: 'summary_large_image', title: meta.title, description: meta.description, image: openGraph.image, 'image:alt': meta.imageAlt }
  for (const [key, value] of Object.entries(twitter)) tags.push(tag('name', `twitter:${key}`, value))
  if (route.kind === 'home') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      email: `mailto:${profile.email}`,
      sameAs: [profile.github, profile.linkedin],
      affiliation: { '@type': 'CollegeOrUniversity', name: profile.school },
      address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressCountry: 'BR' },
      ...(siteUrl && { url: absolute(routePath(route)) }),
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`)
  }
  return tags.join('\n')
}

async function writePage(route, file, dataPath) {
  const html = template
    .replace('lang="pt-BR"', `lang="${route.locale}"`)
    .replace('<!--page-head-->', () => headFor(route))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${dataPath}">${renderPage(route)}</div>`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

for (const { pdf } of resumes) {
  if (pdf) {
    if (!/^\/curriculos\/[a-z\d-]+\.pdf$/i.test(pdf)) throw new Error(`Caminho de currículo inválido: ${pdf}`)
    const file = await readFile(resolve(output, pdf.slice(1)))
    if (file.subarray(0, 5).toString() !== '%PDF-') throw new Error(`Currículo inválido: ${pdf}`)
  }
}

await Promise.all([
  ...siteRoutes.map((route) => {
    const path = routePath(route)
    return writePage(route, resolve(output, `.${path}index.html`), path)
  }),
  writePage({ kind: 'not-found', locale: 'pt-BR' }, resolve(output, '404.html'), '/404.html'),
  writePage({ kind: 'not-found', locale: 'en' }, resolve(output, 'en/404.html'), '/en/404.html'),
])

const sitemap = 'sitemap.xml'
if (siteUrl) {
  const entries = siteRoutes.map((route) => {
    const url = escapeHtml(absolute(routePath(route)))
    const links = [...locales, 'x-default'].map((locale) => {
      const href = escapeHtml(absolute(routePath(route, locale === 'x-default' ? 'pt-BR' : locale)))
      return `<xhtml:link rel="alternate" hreflang="${locale}" href="${href}"/>`
    }).join('')
    return `  <url><loc>${url}</loc>${links}</url>`
  }).join('\n')
  await writeFile(resolve(output, sitemap), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`)
}

await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${absolute(sitemap)}\n` : ''}`)
console.log(`${siteRoutes.length} páginas estáticas geradas, além das páginas 404.`)
