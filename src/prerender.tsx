import { renderToString } from 'react-dom/server'
import { App } from './App'
import { locales, profile, resumes } from './content/profile'
import { getMetadata } from './metadata'
import { routePath, siteRoutes, type Route } from './routes'

export { getMetadata, locales, profile, resumes, routePath, siteRoutes }

export function renderPage(route: Route) {
  return renderToString(<App route={route} />)
}
