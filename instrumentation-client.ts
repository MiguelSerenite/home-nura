import { initBotId } from 'botid/client/core'

const clickPath = '/api/click'

if (process.env.NEXT_PUBLIC_HN_BOTID === '1') {
  initBotId({
    protect: [
      { path: clickPath, method: 'POST', advancedOptions: { checkLevel: 'basic' } },
      { path: clickPath, method: 'HEAD', advancedOptions: { checkLevel: 'basic' } },
    ],
  })

  let warming = false
  function warmClickProof() {
    if (warming || document.hidden || !document.querySelector('a[data-aff-placement]')) return
    warming = true
    // BotID waits for its script before calling the native fetch. Start that
    // work while the document is still open, before a same-tab click leaves it.
    // The HEAD request cannot create or qualify an affiliate event.
    void fetch(clickPath, { method: 'HEAD', cache: 'no-store' }).catch(() => {
      warming = false
    })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', warmClickProof, { once: true })
  } else {
    warmClickProof()
  }
  window.addEventListener('visibilitychange', () => {
    if (document.hidden) return
    warming = false
    warmClickProof()
  })
  document.addEventListener('pointerover', (event) => {
    if (event.target instanceof Element && event.target.closest('a[data-aff-placement]')) warmClickProof()
  }, { passive: true })
}
