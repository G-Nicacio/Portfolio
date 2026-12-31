import { expect, test } from '@playwright/test'
import { profile, resumes } from '../src/content/profile'
import configuration from '../vercel.json' with { type: 'json' }

test('the production build is served with a restrictive, consistent policy', async ({ request }) => {
  const configured = configuration.headers.find(({ source }) => source === '/(.*)')!.headers
  const pdf = resumes.find((resume) => resume.pdf)?.pdf
  expect(pdf).toBeDefined()
  for (const path of ['/', '/en/', '/preferences.js', pdf!]) {
    const response = await request.get(path)
    expect(response.ok(), path).toBe(true)
    const headers = response.headers()
    for (const { key, value } of configured) expect(headers[key.toLowerCase()], path).toBe(value)
    const policy = headers['content-security-policy'].split(';').map((item) => item.trim().split(/\s+/))
    expect(new Set(policy.map(([directive]) => directive)).size).toBe(policy.length)
    expect(Object.fromEntries(policy)).toEqual({
      'default-src': "'none'",
      'script-src': "'self'",
      'script-src-attr': "'none'",
      'style-src': "'self'",
      'style-src-attr': "'none'",
      'img-src': "'self'",
      'font-src': "'self'",
      'connect-src': "'none'",
      'object-src': "'none'",
      'frame-src': "'none'",
      'frame-ancestors': "'none'",
      'base-uri': "'none'",
      'form-action': "'none'",
      'worker-src': "'none'",
      'manifest-src': "'none'",
    })
    expect(headers['permissions-policy']).toContain('camera=(), microphone=(), geolocation=()')
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['x-frame-options']).toBe('DENY')
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['content-security-policy-report-only']).toBeUndefined()
  }
})

test('a public external link opens without opener or referrer', async ({ context, page }) => {
  await context.route(profile.github, async (route) => {
    expect(route.request().headers().referer).toBeUndefined()
    await route.fulfill({ contentType: 'text/html', body: '<title>External destination</title>' })
  })
  await page.goto('/')
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'GitHub', exact: true }).first().click(),
  ])
  await expect(popup).toHaveURL(profile.github)
  expect(await popup.evaluate(() => window.opener)).toBeNull()
  await popup.close()
})
