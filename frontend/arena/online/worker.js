import { roomApi } from './rooms.js'

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/duel') return roomApi(request, env.DB)
    if (pathname === '/' || pathname === '/index.html')
      return new Response(__GAME_HTML__, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' },
      })
    return env.ASSETS?.fetch(request) ?? new Response('Introuvable', { status: 404 })
  },
}
