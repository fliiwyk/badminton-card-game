import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { roomApi } from './online/rooms.js'
import { computer } from '../src/game/engine'

function fixture(t) {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  db.exec(readFileSync(new URL('./online/drizzle/0000_superb_warbound.sql', import.meta.url), 'utf8'))
  // Same prepared statements as the hosted Worker, on an isolated local database.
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
  async function post(op, input = {}, status = 200) {
    const req = new Request('https://example.test/api/duel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ op, ...input }),
    })
    const response = await roomApi(req, binding)
    const result = await response.json()
    assert.equal(response.status, status, result.error)
    assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
    assert.ok(!JSON.stringify(result).includes('host_key'))
    if (result.game) {
      const g = result.game
      assert.ok(g.hands[1].every((x) => x === null))
      assert.ok(g.deck.every((x) => x === null))
      assert.ok(!g.services && !g.pile)
    }
    return result
  }
  const host = { token: 'a'.repeat(64), name: 'Lou', goal: 7, choice: 1, private: false }
  const guest = { token: 'b'.repeat(64), name: 'Noé' }
  return { db, post, host, guest }
}

test('Un salon privé reste invisible et les invitations ne donnent aucun accès aux mains', async (t) => {
  const { post, host, guest, db } = fixture(t)
  const { code } = await post('create', { ...host, private: true })
  assert.equal(code.length, 12)
  assert.deepEqual((await post('list')).matches, [])
  await post('watch', { code, ...guest }, 403)
  await post('leave', { code, ...guest }, 403)
  const joined = await post('join', { code, ...guest })
  assert.equal(joined.seat, 1)
  assert.deepEqual((await post('list')).matches, [])
  assert.equal((await post('join', { code, ...guest })).revision, 1)
  db.exec('UPDATE matches SET updated = 0')
  await post('watch', { ...host, code }, 410)
})

test('Un seul invité obtient la dernière place, puis le match public apparaît complet', async (t) => {
  const { post, host, guest } = fixture(t)
  await post('create', { ...host, goal: 8 }, 400)
  await post('create', { ...host, name: '<test>' }, 400)
  const { code } = await post('create', host)
  assert.equal((await post('create', host)).code, code)
  assert.equal((await post('list')).matches[0].code, code)
  const result = await Promise.allSettled(
    [guest.token, 'd'.repeat(64)].map((token) => post('join', { code, ...guest, token })),
  )
  assert.equal(result.filter((r) => r.status === 'fulfilled').length, 1)
  assert.match(result.find((r) => r.status === 'rejected').reason.message, /complet/)
  assert.deepEqual((await post('list')).matches, [
    { host: host.name, guest: guest.name, goal: 7, status: 'live', code: null },
  ])
  await post('join', { code, ...guest, token: 'e'.repeat(64) }, 409)
  await post('leave', { code, ...host })
  assert.deepEqual((await post('list')).matches, [])
  await post('watch', { ...host, code }, 410)
})

test('Les deux écrans voient chaque action une seule fois du toss au dernier set', async (t) => {
  const { post, host, guest } = fixture(t)
  for (const goal of [7, 15, 21]) {
    const { code } = await post('create', { ...host, goal, token: String(goal).padStart(64, '0') })
    const seats = [
      { code, token: String(goal).padStart(64, '0') },
      { code, ...guest },
    ]
    const away = await post('join', seats[1])
    const home = await post('watch', { ...seats[0], since: 0 })
    assert.equal(away.face, home.face)
    assert.equal(home.game.server, home.choice === home.face ? 0 : 1)
    let views = [home, away],
      revision = 1
    const invalid = { ...seats[home.game.turn], since: revision }
    await post('move', { ...invalid, action: { type: 'next' } }, 409)
    await post('move', { ...invalid, action: { type: 'play', card: 1, face: 3 } }, 400)
    await post('move', { ...seats[1 - home.game.turn], since: revision, action: { type: 'draw' } }, 409)
    while (views[0].game.phase !== 'over') {
      assert.ok(revision < 4000)
      const g = views[0].game
      const playing = g.phase === 'rally'
      const side = playing ? g.turn : 1
      const action = playing ? computer(views[side].game) : { type: 'next' }
      if (!playing) {
        const first = await post('move', { ...seats[0], since: revision, action })
        assert.equal(first.accepted, true)
        assert.equal((await post('move', { ...seats[0], since: revision, action })).revision, revision)
      }
      const payload = { ...seats[side], since: revision, action }
      const next = await post('move', payload)
      if (revision < 5) assert.deepEqual(await post('move', payload), next)
      views[side] = next
      views[1 - side] = await post('watch', { ...seats[1 - side], since: revision })
      revision++
      assert.equal(views[0].revision, revision)
      assert.equal(views[1].revision, revision)
      const [a, b] = views.map((v) => v.game)
      assert.deepEqual(a.top, b.top)
      assert.deepEqual(a.scores, b.scores.slice().reverse())
      assert.equal(a.turn, 1 - b.turn)
      assert.equal(a.phase, b.phase)
      assert.equal(a.hands[0].length, b.hands[1].length)
      assert.ok(!b.hands[0].some((id) => a.hands[0].includes(id)))
    }
    assert.ok(views[1].game.sets.length >= 2)
    assert.deepEqual((await post('list')).matches, [])
  }
})
