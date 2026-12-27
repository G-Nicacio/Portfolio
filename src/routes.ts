import { projects, type Project } from './content/projects'
import { locales, type Locale } from './content/profile'

export type Route =
  | { kind: 'home' | 'not-found'; locale: Locale }
  | { kind: 'project'; locale: Locale; project: Project }

export type Section = 'projetos' | 'sobre' | 'trajetoria' | 'curriculos' | 'contato'

const sectionIds = {
  'pt-BR': { projetos: 'projetos', sobre: 'sobre', trajetoria: 'trajetoria', curriculos: 'curriculos', contato: 'contato' },
  en: { projetos: 'projects', sobre: 'about', trajetoria: 'background', curriculos: 'resumes', contato: 'contact' },
}

export const homePath = (locale: Locale) => locale === 'en' ? '/en/' : '/'
export const projectPath = (locale: Locale, project: Project) =>
  locale === 'en' ? `/en/projects/${project.englishSlug ?? project.slug}/` : `/projetos/${project.slug}/`
export const sectionId = (locale: Locale, section: Section) => sectionIds[locale][section]
export const sectionPath = (locale: Locale, section: Section) => `${homePath(locale)}#${sectionId(locale, section)}`

export const siteRoutes: Route[] = locales.flatMap((locale): Route[] => [
  { kind: 'home', locale },
  ...projects.map((project): Route => ({ kind: 'project', locale, project })),
])

export function routePath(route: Route, locale = route.locale) {
  return route.kind === 'project' ? projectPath(locale, route.project) : homePath(locale)
}

export function resolveRoute(pathname: string): Route {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') + '/'
  return siteRoutes.find((route) => routePath(route) === path) ?? {
    kind: 'not-found',
    locale: path.startsWith('/en/') ? 'en' : 'pt-BR',
  }
}
