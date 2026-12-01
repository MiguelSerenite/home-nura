import { robotsTxt } from '@/lib/robots'

// Built once at deploy time, like the app/robots.ts metadata route it replaces.
export const dynamic = 'force-static'

export function GET(): Response {
  return new Response(robotsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
