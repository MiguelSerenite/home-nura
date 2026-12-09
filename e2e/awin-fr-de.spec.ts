import { expect, test } from '@playwright/test'

test('offers exact brands in their approved editions and excludes the refused Italian programme', async ({ request }) => {
  for (const [path, id, destination] of [
    ['/de/guides/airfryers', '112896', 'cosori.de'],
    ['/de/blog/comparatif-robot-aspirateur-laveur', '30763', 'ecovacs.com%2Fde%2F'],
    ['/fr/blog/comparatif-robot-aspirateur-laveur', '114674', 'fr.narwal.com'],
  ]) {
    const response = await request.get(path)
    expect(response.ok()).toBe(true)
    const html = await response.text()
    expect(html).toContain('awinmid=' + id)
    expect(html).toContain(destination)
  }
  const italian = await request.get('/it/blog/comparatif-robot-aspirateur-laveur')
  expect(italian.ok()).toBe(true)
  expect(await italian.text()).not.toMatch(/awinmid=(?:82873|114674|131578)/)
})
