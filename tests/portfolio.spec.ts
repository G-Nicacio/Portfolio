import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { copy, profile, resumes } from '../src/content/profile'
import { routePath, siteRoutes } from '../src/routes'

test('switching languages resets homepage anchors, preserves projects and remembers the preference', async ({ page }) => {
  await page.goto('/#projetos')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await page.getByRole('link', { name: 'EN · English', exact: true }).click()
  await expect(page).toHaveURL('/en/')
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.goto('/')
  await expect(page).toHaveURL(/\/en\/$/)
  await page.getByRole('link', { name: 'C-ash', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/projects\/c-ash\/$/)
  await page.getByRole('link', { name: 'PT · Português (Brasil)', exact: true }).click()
  await expect(page).toHaveURL(/\/projetos\/c-ash\/$/)
  await expect(page.getByRole('heading', { name: 'Minha contribuição' })).toBeVisible()
  await page.getByRole('link', { name: 'Voltar aos projetos' }).click()
  await expect(page).toHaveURL(/\/#projetos$/)
  await page.goto('/en/#projects')
  await page.getByRole('link', { name: 'PT · Português (Brasil)', exact: true }).click()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
})

test('theme is initially light and persists after navigation and reload', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Alternar tema' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('link', { name: 'Grimoria', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
})

test('Tricomplex preserves the case study and source links when switching languages', async ({ page }) => {
  await page.goto('/#projetos')
  await page.getByRole('link', { name: 'Tricomplex', exact: true }).click()
  await expect(page).toHaveURL(/\/projetos\/tricomplex\/$/)
  await expect(page.getByRole('heading', { name: 'Tricomplex', exact: true })).toBeVisible()
  await expect(page.getByText('Análise determinística', { exact: true })).toBeVisible()
  await expect(page.getByText('Gemini · apoio ao relatório')).toBeVisible()
  await expect(page.getByText(/nove classificações/)).toBeVisible()

  const sidebar = page.getByRole('complementary')
  await expect(sidebar.getByRole('link')).toHaveCount(4)
  await expect(sidebar.getByRole('link', { name: 'Extractor e API' })).toHaveAttribute('href', 'https://github.com/Tricomplex/back.extractor')

  await page.getByRole('link', { name: 'EN · English', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/projects\/tricomplex\/$/)
  await expect(page.getByText('Deterministic analysis', { exact: true })).toBeVisible()
  await expect(page.getByText('Gemini · reporting assistance')).toBeVisible()
  await expect(page.getByText(/nine Mercosur Common Nomenclature/)).toBeVisible()
  await expect(sidebar.getByRole('link', { name: 'Main repository' })).toHaveAttribute('href', 'https://github.com/Tricomplex/tricomplex')

  await page.setViewportSize({ width: 390, height: 844 })
  const assistance = await page.getByText('Gemini · reporting assistance').boundingBox()
  const caption = await page.locator('figcaption').boundingBox()
  expect(assistance).not.toBeNull()
  expect(caption).not.toBeNull()
  expect(assistance!.y + assistance!.height).toBeLessThanOrEqual(caption!.y)
})

test.describe('mobile navigation', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })

  test('menu supports touch, keyboard and Escape', async ({ page }) => {
    await page.goto('/')
    const menu = page.getByRole('button', { name: 'Menu de navegação' })
    const navigation = page.getByRole('navigation', { name: 'Navegação principal' })
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(navigation).toBeHidden()
    await menu.focus()
    await page.keyboard.press('Enter')
    await expect(navigation.getByRole('link', { name: 'Projetos' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.tap()
    await navigation.getByRole('link', { name: 'Contato' }).tap()
    await expect(page).toHaveURL(/#contato$/)
    await expect(navigation).toBeHidden()
    const emailLink = page.getByRole('link', { name: `${profile.email} · ${copy['pt-BR'].sendEmail}`, exact: true })
    await expect(emailLink).toHaveAttribute('href', `mailto:${profile.email}`)
  })
})

test('all production pages render with working internal links and local assets', async ({ page, request, baseURL, browserName }) => {
  const errors: string[] = []
  const cspViolations: string[] = []
  const externalOrigins = new Set<string>()
  await page.exposeFunction('recordPortfolioCspViolation', (directive: string) => {
    cspViolations.push(directive)
  })
  await page.addInitScript(() => {
    const browser = window as typeof window & { recordPortfolioCspViolation: (directive: string) => Promise<void> }
    document.addEventListener('securitypolicyviolation', (event) => {
      void browser.recordPortfolioCspViolation(event.effectiveDirective)
    })
  })
  await page.route('**/*', (route) => {
    const origin = new URL(route.request().url()).origin
    if (origin === baseURL) return route.continue()
    externalOrigins.add(origin)
    return route.abort()
  })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    // Firefox can warn about an early layout from Playwright's debugger, not the page.
    if (browserName === 'firefox' && message.type() === 'warning'
      && message.location().url === 'debugger eval code'
      && message.text().includes('Layout was forced before the page was fully loaded.')) return
    if (['error', 'warning'].includes(message.type())) errors.push(message.text().slice(0, 350))
  })
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })
  const internal = new Set<string>()
  for (const route of siteRoutes) {
    const response = await page.goto(routePath(route))
    expect(response?.status()).toBe(200)
    expect(response?.headers()['content-security-policy']).toContain("script-src 'self'")
    await expect(page.locator('html')).toHaveAttribute('lang', route.locale)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.locator('iframe, object, embed, form, style, [style], script:not([src]):not([type="application/ld+json"])')).toHaveCount(0)
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', route.locale === 'en' ? 'en_US' : 'pt_BR')
    const title = await page.title()
    expect(title).toContain(route.kind === 'project' ? route.project.title[route.locale] : 'Gustavo Nicacio Aydelkop')
    const references = await page.locator('a[href], img[src], link[rel="icon"], meta[property="og:image"]').evaluateAll((nodes, origin) =>
      nodes.flatMap((node) => {
        const raw = node.getAttribute('href') ?? node.getAttribute('src') ?? node.getAttribute('content')
        if (!raw) return []
        const url = new URL(raw, location.href)
        return url.origin === origin ? [url.pathname + url.hash] : []
      }), baseURL)
    references.forEach((href) => internal.add(href))
    const unsafeLinks = await page.locator('a[href]').evaluateAll((elements) => elements
      .map((element) => element as HTMLAnchorElement)
      .filter((link) => {
        if (link.protocol === 'mailto:') return false
        if (link.origin === location.origin) return link.protocol !== location.protocol
        return link.protocol !== 'https:' || link.target !== '_blank'
          || !link.relList.contains('noopener') || !link.relList.contains('noreferrer')
      })
      .map((link) => link.protocol))
    expect(unsafeLinks).toEqual([])
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0)
    }
  }
  for (const href of internal) {
    const [path, hash] = href.split('#')
    const response = await request.get(path)
    expect(response.ok(), href).toBe(true)
    if (hash) expect(await response.text(), href).toContain(`id="${hash}"`)
  }
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.getByRole('button', { name: 'Alternar tema' }).click()
  await Promise.all([
    page.waitForURL('/en/', { waitUntil: 'load' }),
    page.getByRole('link', { name: 'EN · English', exact: true }).click(),
  ])
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(cspViolations).toEqual([])
  expect([...externalOrigins]).toEqual([])
  expect(errors).toEqual([])
})

for (const width of [1440, 1280, 768, 390, 320]) {
  test(`no horizontal overflow at ${width}px on home and project pages`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    for (const path of ['/', '/en/', '/projetos/c-ash/', '/projetos/tricomplex/', '/en/projects/pediatric-iot-monitoring/']) {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width)
    }
  })
}

test('keyboard skip link, reduced motion and WCAG AA automated checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const projectLink = page.getByRole('link', { name: copy['pt-BR'].viewProjects, exact: true })
  await expect(projectLink).toHaveCSS('transition-property', 'background-color, border-color')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(projectLink).toHaveCSS('transition-property', 'none')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  expect(await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior)).toBe('auto')

  async function checkAccessibility() {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([])
  }

  await checkAccessibility()
  await page.getByRole('button', { name: 'Alternar tema' }).click()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Menu de navegação' }).click()
  await checkAccessibility()
  await page.goto('/en/projects/grimoria/')
  await checkAccessibility()
})

test('resumes expose only existing PDFs and visibly mark upcoming versions', async ({ page, request }) => {
  await page.goto('/#curriculos')
  const section = page.getByRole('region', { name: 'Currículos' })
  for (const [index, resume] of resumes.entries()) {
    const card = section.getByRole('listitem').nth(index)
    if (resume.pdf) {
      await expect(card.getByRole('link', { name: 'Visualizar PDF' })).toHaveAttribute('href', resume.pdf)
      const response = await request.get(resume.pdf)
      expect(response.ok()).toBe(true)
      expect(response.headers()['content-type']).toContain('application/pdf')
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
      const download = page.waitForEvent('download')
      await card.getByRole('link', { name: 'Baixar PDF' }).click()
      expect((await download).suggestedFilename()).toMatch(/\.pdf$/)
    } else {
      await expect(card.getByText('PDF ainda indisponível')).toBeVisible()
      await expect(card.getByRole('link')).toHaveCount(0)
    }
  }
})

test('SEO uses the configured public origin when available', async ({ page, request }) => {
  await page.goto('/en/projects/c-ash/')
  const robots = await (await request.get('/robots.txt')).text()
  const sitemapUrl = /^Sitemap: (\S+)$/m.exec(robots)?.[1]
  const canonical = page.locator('link[rel="canonical"]')
  if (!sitemapUrl) {
    await expect(canonical).toHaveCount(0)
    return
  }

  const origin = new URL(sitemapUrl).origin
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap.match(/<loc>/g)).toHaveLength(siteRoutes.length)
  for (const route of siteRoutes) {
    expect(sitemap).toContain(`<loc>${origin}${routePath(route)}</loc>`)
  }
  await expect(canonical).toHaveAttribute('href', `${origin}/en/projects/c-ash/`)
  await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute('href', `${origin}/projetos/c-ash/`)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${origin}/media/share-en.png`)
})

test('prerendered content is readable without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  await page.goto('/en/projects/privacy-inspector/')
  await expect(page.getByRole('heading', { name: 'Privacy Inspector', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Back to projects' }).click()
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeVisible()
  await page.goto('/404.html')
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
  await page.goto('/en/404.html')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.close()
})
