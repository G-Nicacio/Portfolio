import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'
const output = resolve(process.argv[2] ?? 'test-results/visual')
await mkdir(output, { recursive: true })
const browser = await chromium.launch()

try {
  const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' })
  for (const [width, height] of [[1440, 1000], [1280, 920], [768, 1024], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.evaluate(async () => {
      await document.fonts.ready
      const images = [...document.images]
      images.forEach((image) => { image.loading = 'eager' })
      await Promise.all(images.map((image) => image.decode()))
    })
    await page.screenshot({ path: resolve(output, `inicio-${width}.png`) })
    if (width === 1440 || width === 390) {
      await page.screenshot({ path: resolve(output, `inicio-completo-${width}.png`), fullPage: true })
    }
  }
  await page.getByRole('button', { name: 'Alternar tema' }).click()
  await page.getByRole('button', { name: 'Menu de navegação' }).click()
  await page.screenshot({ path: resolve(output, 'menu-escuro-390.png') })
  await page.setViewportSize({ width: 1280, height: 920 })
  await page.getByRole('button', { name: 'Alternar tema' }).click()
  await page.goto('/en/projects/c-ash/')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve(output, 'c-ash-en-1280.png') })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/#projetos')
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.project-grid').screenshot({ path: resolve(output, 'projetos-1440.png') })
  await page.goto('/projetos/tricomplex/')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve(output, 'tricomplex-1440.png'), fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/en/projects/tricomplex/')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve(output, 'tricomplex-en-390.png'), fullPage: true })
  console.log(`Capturas salvas em ${output}`)
} finally {
  await browser.close()
}
