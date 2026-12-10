import { initBotId } from 'botid/client/core'

if (process.env.NEXT_PUBLIC_HN_BOTID === '1') {
  initBotId({
    protect: [{ path: '/api/click', method: 'POST', advancedOptions: { checkLevel: 'basic' } }],
  })
}
