import { roomApi } from './rooms.js'

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/duel') return roomApi(request, env.DB)
    if (pathname === '/atelier-version.json' && env.ATELIER_SOURCE)
      return Response.json({ source: env.ATELIER_SOURCE, server: 'current' }, {
        headers: { 'Cache-Control': 'no-store' },
      })
    if (pathname === '/' || pathname === '/index.html')
      return new Response(__GAME_HTML__, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache',
          ...(env.ATELIER_SOURCE && { 'X-Atelier-Source': env.ATELIER_SOURCE }),
        },
      })
    return env.ASSETS?.fetch(request) ?? new Response('Introuvable', { status: 404 })
  },
}
