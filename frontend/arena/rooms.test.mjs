import { test } from 'node:test'
import assert from 'node:assert/strict'
import { memoryRooms } from '../atelier/memory.mjs'
import { roomApi } from './online/rooms.js'
import { matchPoints } from './rallies.js'
import { cards, computer, play } from '../src/game/engine'

function fixture(t) {
  const { db, binding } = memoryRooms()
  t.after(() => db.close())
  async function post(op, input = {}, status = 200) {
    const req = new Request('https://example.test/api/duel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ op, protocol: 3, ...input }),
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
  const host = { token: 'a'.repeat(64), name: 'Lou', goal: 5, private: false }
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
  assert.equal((await post('join', { code, ...guest })).revision, 0)
  db.exec('UPDATE matches SET updated = 0')
  await post('watch', { ...host, code }, 410)
})

test('Un seul invité obtient la dernière place, puis le match public apparaît complet', async (t) => {
  const { post, host, guest } = fixture(t)
  await post('create', { ...host, protocol: 2 }, 409)
  for (const goal of [7, 21]) await post('create', { ...host, goal }, 400)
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
    { host: host.name, guest: guest.name, goal: 5, status: 'live', code: null },
  ])
  await post('join', { code, ...guest, token: 'e'.repeat(64) }, 409)
  await post('leave', { code, ...host })
  assert.deepEqual((await post('list')).matches, [])
  await post('watch', { ...host, code }, 410)
})

test('Les deux écrans voient chaque action une seule fois du toss au dernier set', async (t) => {
  const { post, host, guest } = fixture(t)
  for (const goal of [5, 8, 15]) {
    const { code } = await post('create', { ...host, goal, token: String(goal).padStart(64, '0') })
    const seats = [
      { code, token: String(goal).padStart(64, '0') },
      { code, ...guest },
    ]
    const { picker } = await post('join', seats[1])
    await post('choose', { ...seats[picker], choice: 1 })
    const away = await post('watch', seats[1])
    const home = await post('watch', { ...seats[0], since: 0 })
    assert.equal(away.face, home.face)
    assert.equal(home.game.server, home.choice === home.face ? picker : 1 - picker)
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
      assert.deepEqual(a.lets, b.lets.slice().reverse())
      assert.equal(a.turn, 1 - b.turn)
      assert.equal(a.phase, b.phase)
      assert.equal(a.hands[0].length, b.hands[1].length)
      assert.ok(!b.hands[0].some((id) => a.hands[0].includes(id)))
    }
    assert.ok(views[1].game.sets.length >= 2)
    // Both players can see the same points again, each from their own side.
    const [mine, theirs] = views.map((v) => matchPoints(v.game))
    assert.equal(mine.length, theirs.length)
    for (const [i, point] of mine.entries()) {
      assert.deepEqual(point.score, theirs[i].score.slice().reverse())
      assert.deepEqual(point.steps.map((s) => s.face?.id), theirs[i].steps.map((s) => s.face?.id))
      assert.ok(point.steps.every((s, n) => s.player === 1 - theirs[i].steps[n].player))
    }
    assert.equal(views[0].rematch, 'available')
    const again = (side) => post('rematch', { ...seats[side], since: revision })
    if (goal === 5) {
      await post('leave', seats[0])
      assert.equal((await again(1)).rematch, 'closed')
      assert.equal((await post('watch', seats[1])).game.phase, 'over')
    } else {
      if (goal === 15) {
        assert.equal((await again(0)).rematch, 'waiting')
        assert.equal((await again(0)).rematch, 'waiting')
        assert.equal((await post('watch', { ...seats[1], since: revision })).rematch, 'invited')
        await again(1)
      } else await Promise.all([again(0), again(1)])
      const pending = await post('watch', { ...seats[0], since: revision })
      assert.equal(pending.pending, true)
      assert.equal(pending.revision, revision + 1)
      assert.equal(pending.picker, (await again(0)).picker)
      const rematch = await post('choose', { ...seats[pending.picker], choice: 0, since: pending.revision })
      assert.equal(rematch.goal, goal)
      assert.deepEqual(rematch.game.scores, [0, 0])
      assert.deepEqual(rematch.game.sets, [])
      assert.equal(rematch.game.hands[0].length, 7)
      assert.equal(rematch.guest, guest.name)
      await post('leave', seats[1])
    }
    assert.deepEqual((await post('list')).matches, [])
  }
})

test('En ligne, le serveur tire la réponse du Challenge une fois et les deux écrans la partagent', async (t) => {
  const { post, host, guest, db } = fixture(t)
  const { code } = await post('create', host)
  await post('join', { code, ...guest })
  const { picker } = JSON.parse(db.prepare('SELECT data FROM matches').get().data)
  await post('choose', { code, ...(picker ? guest : host), choice: 0 })
  const row = JSON.parse(db.prepare('SELECT data FROM matches').get().data)
  // Put an ordinary lift in front of the player who holds Challenge.
  const side = row.game.turn
  const pack = [...row.game.hands.flat(), ...row.game.deck].filter((id) => id !== 48 && id !== 33)
  row.game.hands[side] = [48, ...pack.splice(0, 6)]
  row.game.hands[1 - side] = pack.splice(0, 7)
  row.game.deck = pack
  row.game.pile = [33]
  row.game.top = cards[33][0]
  db.prepare('UPDATE matches SET data=?').run(JSON.stringify(row))
  const [me, you] = side ? [guest, host] : [host, guest]
  const sent = { code, ...me, since: 1, action: { ...play(cards[48][0]), call: 'out' } }
  const mine = await post('move', sent)
  const theirs = await post('watch', { code, ...you, since: 1 })
  const { call } = mine.game.top
  assert.ok(['in', 'out'].includes(call))
  assert.equal(theirs.game.top.call, call)
  assert.deepEqual(mine.game.scores, call === 'out' ? [1, 0] : [0, 1])
  assert.deepEqual(theirs.game.scores, [...mine.game.scores].reverse())
  // Sending the same move again cannot buy a second answer.
  for (let i = 0; i < 8; i++) assert.equal((await post('move', sent)).game.top.call, call)
})

test('Le tirage attend deux joueurs, une seule personne choisit et le lancer est unique', async (t) => {
  const { post, host, guest } = fixture(t)
  const { code } = await post('create', host)
  const seats = [
    { code, ...host },
    { code, ...guest },
  ]
  await post('choose', { ...seats[0], choice: 1 }, 409)
  const pending = await post('join', seats[1])
  const { picker } = pending
  assert.ok([0, 1].includes(picker))
  assert.equal(pending.face, undefined)
  assert.equal(pending.game, undefined)
  assert.equal((await post('watch', { ...seats[0], since: 0 })).picker, picker)
  await post('move', { ...seats[0], since: 0, action: { type: 'draw' } }, 409)
  await post('choose', { ...seats[1 - picker], choice: 1 }, 403)
  await post('choose', { ...seats[picker], choice: 2 }, 400)
  const [first, retry] = await Promise.all(
    [0, 1].map((choice) => post('choose', { ...seats[picker], choice })),
  )
  assert.deepEqual(first, retry)
  const other = await post('watch', { ...seats[1 - picker], since: 0 })
  assert.equal(first.game.server, first.face === first.choice ? 0 : 1)
  assert.equal(other.game.server, 1 - first.game.server)
})

test('Un écran en pause surveille les départs, une brève coupure permet la reprise, une absence ferme le match', async (t) => {
  const { post, host, guest, db } = fixture(t)
  const { code } = await post('create', host)
  const { picker } = await post('join', { ...guest, code })
  await post('choose', { code, ...[host, guest][picker], choice: 0 })
  db.exec('UPDATE matches SET guest_seen=guest_seen-12000')
  const watch = { ...host, code, since: 0, presenceOnly: true }
  const signal = await post('watch', watch)
  assert.ok(signal.away > 0)
  assert.equal(signal.game, undefined)
  await post('watch', { ...guest, code })
  assert.equal((await post('watch', watch)).away, undefined)
  assert.ok((await post('watch', { ...host, code })).game)
  db.exec('UPDATE matches SET guest_seen=guest_seen-26000')
  assert.deepEqual((await post('list')).matches, [])
  await post('watch', watch, 410)
  await post('watch', { ...guest, code }, 410)
})

test('Le chat reste dans le match, borne les messages et ne change ni la révision ni les cartes', async (t) => {
  const { post, host, guest, db } = fixture(t)
  const { code } = await post('create', host)
  const { picker } = await post('join', { ...guest, code })
  await post('choose', { code, ...[host, guest][picker], choice: 0 })
  const a = { code, ...host },
    b = { code, ...guest }
  const original = await post('watch', a)
  await post('chat', { code, token: 'd'.repeat(64), text: 'coucou' }, 403)
  for (const text of ['   ', 'x'.repeat(161), 42]) await post('chat', { ...a, text }, 400)
  await Promise.all([post('chat', { ...a, text: 'Bien joué !' }), post('chat', { ...b, text: 'Merci !' })])
  await post('chat', { ...a, text: 'spam' }, 429)
  const state = await post('watch', { ...b, since: 1 })
  assert.equal(state.chat.length, 2)
  assert.equal(state.chat.find((m) => m.seat === 0).text, 'Bien joué !')
  assert.ok(!JSON.stringify(await post('list')).includes('Bien joué'))
  assert.deepEqual((await post('watch', a)).game, original.game)
  for (let i = 0; i < 25; i++) {
    const history = JSON.parse(db.prepare('SELECT messages FROM matches').get().messages)
    db.prepare('UPDATE matches SET messages=?').run(JSON.stringify(history.map((m) => ({ ...m, at: 0 }))))
    await post('chat', { ...a, text: String(i) })
  }
  assert.equal((await post('watch', b)).chat.length, 24)
})
