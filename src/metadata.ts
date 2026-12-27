import { copy, profile } from './content/profile'
import type { Route } from './routes'

export const shareImages = { 'pt-BR': '/media/share-pt.png', en: '/media/share-en.png' }

export function getMetadata(route: Route) {
  const t = copy[route.locale]
  const title = {
    home: t.title,
    'not-found': `${t.notFound} | ${profile.name}`,
    project: route.kind === 'project' ? `${route.project.title[route.locale]} | ${profile.name}` : t.title,
  }[route.kind]
  return {
    title,
    description: route.kind === 'project' ? route.project.summary[route.locale] : t.description,
    image: shareImages[route.locale],
    imageAlt: t.shareAlt,
    ogLocale: route.locale === 'en' ? 'en_US' : 'pt_BR',
    alternateOgLocale: route.locale === 'en' ? 'pt_BR' : 'en_US',
  }
}
