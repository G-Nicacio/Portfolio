import { readdir, readFile } from 'node:fs/promises'
import { join, relative, resolve, sep } from 'node:path'
import { getMetadata, profile, resumes, routePath, siteRoutes } from '../.prerender/prerender.js'

const output = resolve('dist')
const expected = new Set([
  '404.html', 'en/404.html', 'robots.txt', 'preferences.js', 'media/favicon.png',
  ...['manrope', 'react', 'lucide-react', 'tailwindcss', 'vite'].map((name) => `licenses/${name}.txt`),
])
if (process.env.SITE_URL) expected.add('sitemap.xml')

const media = [profile.portrait.src, ...resumes.flatMap(({ pdf }) => pdf ? [pdf] : [])]
for (const route of siteRoutes) {
  expected.add(routePath(route).slice(1) + 'index.html')
  media.push(getMetadata(route).image)
  if (route.kind === 'project' && route.project.visual.image) media.push(route.project.visual.image.src)
}
for (const path of media) expected.add(path.slice(1))

let checked = 0
for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue
  const file = join(entry.parentPath, entry.name)
  const path = relative(output, file).split(sep).join('/')
  const bundleAsset = /^assets\/[\w.-]+-[\w-]{8}\.(?:js|css|woff2)$/.test(path)
  if (!entry.isFile() || (!expected.delete(path) && !bundleAsset)) {
    throw new Error(`Artefato fora da lista de publicação: ${JSON.stringify(path)}`)
  }
  if (/\.(?:js|css)$/.test(path) && /(?:\/\/[#@]|\/\*[#@])\s*sourceMappingURL\s*=/.test(await readFile(file, 'utf8'))) {
    throw new Error(`Source map referenciado em ${path}`)
  }
  checked++
}
if (expected.size) throw new Error(`Artefatos esperados ausentes: ${[...expected].join(', ')}`)
console.log(`Auditoria de publicação aprovada. ${checked} arquivos conferidos em dist/.`)
