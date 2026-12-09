import { expect, test } from '@playwright/test'
import { LANGUAGES } from '../lib/i18n'
import { ARLO_UK_IMAGE_SOURCE, ARLO_UK_MODELS } from '../lib/merchant-offers/arlo-uk'

for (const model of ARLO_UK_MODELS) {
  test(`Arlo ${model.sku} points to its official product on the UK category alone`, async ({ page }) => {
    const path = '/securite-maison/' + model.category
    const ukResponse = await page.goto('/en' + path)
    expect(ukResponse?.headers()['content-security-policy']).toContain(ARLO_UK_IMAGE_SOURCE)
    const link = page.locator('a[href*="awinmid=122884"]')
    await expect(link).toHaveCount(1)
    await expect(link).toHaveAttribute('rel', 'sponsored nofollow')
    await expect(link).not.toHaveAttribute('target', '_blank')
    const url = new URL((await link.getAttribute('href'))!)
    expect(url.origin + url.pathname).toBe('https://www.awin1.com/cread.php')
    expect(url.searchParams.get('ued')).toBe(model.destination)
    expect(url.searchParams.get('awinaffid')).toBe('1255925')
    expect(url.searchParams.get('clickref')).toMatch(/^homenura_en_.+_brand_offer$/)
    await expect(page.getByText('Cloud video history requires a paid Arlo Secure subscription.')).toBeVisible()
    await expect(page.getByText('AI-assisted offer information.')).toBeVisible()

    for (const lang of LANGUAGES.filter((value) => value !== 'en')) {
      const response = await page.request.get('/' + lang + path)
      expect(response.ok()).toBe(true)
      const policy = response.headers()['content-security-policy']
      if (lang === 'fr') expect(policy).toContain(ARLO_UK_IMAGE_SOURCE)
      else expect(policy).not.toContain(ARLO_UK_IMAGE_SOURCE)
      expect(await response.text()).not.toContain('awinmid=122884')
    }
  })
}

test('the UK security pillar still links to categories without Arlo purchase links', async ({ request }) => {
  const page = await request.get('/en/securite-maison')
  expect(page.ok()).toBe(true)
  expect(await page.text()).not.toContain('awinmid=122884')
})
