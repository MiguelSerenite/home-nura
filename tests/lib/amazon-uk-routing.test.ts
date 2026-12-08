import { expect, it } from 'vitest'
import { britishAmazonArticleHtml, britishAmazonDestination } from '@/lib/amazon-uk-routing'

it('uses a verified British product page and searches by model for an unverified ASIN', () => {
  const product = (asin: string) => 'https://www.amazon.fr/dp/' + asin + '?tag=homenuraen05-21'
  expect(britishAmazonDestination(product('B0D9S9Y16Y'))).toBe('https://www.amazon.co.uk/dp/B0D9S9Y16Y?tag=homenurauk-21')
  const search = new URL(britishAmazonDestination(product('B000000001'), 'TP-Link Tapo P100 UK 3-pin'))
  expect(search.pathname).toBe('/s')
  expect(search.hostname).toBe('www.amazon.co.uk')
  expect(search.searchParams.get('k')).toBe('TP-Link Tapo P100 UK 3-pin')
  expect(search.searchParams.get('tag')).toBe('homenurauk-21')
})

it('preserves local nonaffiliate and North American links and normalizes HTML model links', () => {
  const regional = 'https://www.amazon.fr/s?k=North+American+model&tag=homenuraus-21'
  expect(britishAmazonDestination(regional)).toBe(regional)
  expect(britishAmazonDestination('https://www.amazon.fr/dp/B0D9S9Y16Y')).toBe('https://www.amazon.fr/dp/B0D9S9Y16Y')
  const href = 'https://www.amazon.fr/dp/B000000001?tag=homenuraen05-21'
  const html = `<a href="${href}" rel="sponsored">Check price</a>`
  expect(britishAmazonArticleHtml(html, [{ name: 'Model X', url: href }])).toContain('www.amazon.co.uk/s?k=Model+X&amp;tag=homenurauk-21')
})
