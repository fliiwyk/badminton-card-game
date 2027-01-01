import { memoryRooms } from './memory.mjs'

// Vite reads this file before the first build, when the server does not exist yet.
const compiled = new URL('../arena/hosted/dist/server/index.js', import.meta.url).href

function serveRooms(server, answer) {
  const { db, binding } = memoryRooms()
  server.httpServer?.once('close', () => db.close())
  server.middlewares.use('/api/duel', async (req, res, next) => {
    try {
      if (req.method !== 'POST') return res.writeHead(405).end()
      const chunks = []
      let length = 0
      for await (const chunk of req) {
        length += chunk.length
        if (length > 2048) return res.writeHead(413).end()
        chunks.push(chunk)
      }
      const result = await answer(new Request('http://127.0.0.1/api/duel', {
        method: 'POST',
        headers: {
          'content-type': req.headers['content-type'] || '',
          'sec-fetch-site': req.headers['sec-fetch-site'] || '',
        },
        body: Buffer.concat(chunks),
      }), binding)
      res.writeHead(result.status, Object.fromEntries(result.headers))
      res.end(await result.text())
    } catch (error) {
      next(error)
    }
  })
}

export function localDuel() {
  return {
    name: 'atelier-duel',
    apply: 'serve',
    // Vite loads the same rules as the two clients, including edits made during a session.
    configureServer: (server) =>
      serveRooms(server, async (request, db) =>
        (await server.ssrLoadModule('/online/rooms.js')).roomApi(request, db)),
    // The installable preview uses the compiled server, like the public site.
    configurePreviewServer: (server) =>
      serveRooms(server, async (request, db) =>
        (await import(compiled)).default.fetch(request, { DB: db })),
  }
}
