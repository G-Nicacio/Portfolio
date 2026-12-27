import { describe, expect, it } from 'vitest'
import { locales } from './content/profile'
import { projects } from './content/projects'
import { getMetadata } from './metadata'
import { resolveRoute, routePath, sectionPath, siteRoutes } from './routes'

describe('portfolio routes', () => {
  it('generates a distinct, resolvable page for each locale and project', () => {
    const paths = siteRoutes.map((route) => routePath(route))
    expect(new Set(paths).size).toBe(locales.length * (1 + projects.length))
    for (const route of siteRoutes) {
      expect(resolveRoute(routePath(route))).toEqual(route)
      expect(resolveRoute(routePath(route).replace(/\/$/, ''))).toEqual(route)
    }
  })

  it('changes the language without losing the current project', () => {
    const route = resolveRoute('/projetos/c-ash/')
    expect(routePath(route, 'en')).toBe('/en/projects/c-ash/')
    expect(resolveRoute('/en/projects/c-ash/')).toMatchObject({ kind: 'project', locale: 'en' })
    expect(routePath(resolveRoute('/projetos/monitoramento-iot-pediatrico/'), 'en')).toBe('/en/projects/pediatric-iot-monitoring/')
  })

  it('localizes homepage anchors and unknown routes', () => {
    expect(sectionPath('pt-BR', 'curriculos')).toBe('/#curriculos')
    expect(sectionPath('en', 'curriculos')).toBe('/en/#resumes')
    expect(resolveRoute('/en/projects/unknown/')).toEqual({ kind: 'not-found', locale: 'en' })
    expect(resolveRoute('/unknown/')).toEqual({ kind: 'not-found', locale: 'pt-BR' })
  })

  it('provides project-specific descriptions and localized previews', () => {
    const portuguese = getMetadata(resolveRoute('/projetos/grimoria/'))
    const english = getMetadata(resolveRoute('/en/projects/grimoria/'))
    expect(portuguese.title).toContain('Grimoria')
    expect(portuguese.description).not.toBe(english.description)
    expect(portuguese.image).toBe('/media/share-pt.png')
    expect(english.ogLocale).toBe('en_US')
  })
})
