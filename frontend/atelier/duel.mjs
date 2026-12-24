import { memoryRooms } from './memory.mjs'

// Vite loads the same rules as the two clients, including edits made during a session.
export function localDuel() {
  return {
    name: 'atelier-duel',
    apply: 'serve',
    configureServer(server) {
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
          const { roomApi } = await server.ssrLoadModule('/online/rooms.js')
          const result = await roomApi(new Request('http://127.0.0.1/api/duel', {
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
    },
  }
}
