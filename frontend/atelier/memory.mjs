import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'

// The tests and the local editor each get a fresh database. No D1 credentials.
export function memoryRooms() {
  const db = new DatabaseSync(':memory:')
  const migration = (path) =>
    readFileSync(new URL('../arena/online/drizzle/' + path, import.meta.url), 'utf8')
  for (const { tag } of JSON.parse(migration('meta/_journal.json')).entries) {
    db.exec(migration(tag + '.sql'))
  }
  const binding = {
    prepare(sql) {
      const stmt = db.prepare(sql)
      return {
        bind: (...args) => ({
          first: () => stmt.get(...args),
          all: () => ({ results: stmt.all(...args) }),
          run: () => ({ meta: stmt.run(...args) }),
        }),
      }
    },
    batch: (list) => list.map((s) => s.run()),
  }
  return { db, binding }
}
