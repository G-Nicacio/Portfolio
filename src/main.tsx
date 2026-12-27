import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import './styles.css'
import { App } from './App'
import { getMetadata } from './metadata'
import { resolveRoute, routePath } from './routes'

const container = document.getElementById('root')!
const route = resolveRoute(window.location.pathname)
const prerenderedRoute = container.dataset.path && resolveRoute(container.dataset.path)
const app = <App route={route} />

if (prerenderedRoute && prerenderedRoute.kind === route.kind && routePath(prerenderedRoute) === routePath(route)) {
  hydrateRoot(container, app)
} else {
  const metadata = getMetadata(route)
  document.documentElement.lang = route.locale
  document.title = metadata.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
  createRoot(container).render(app)
}
