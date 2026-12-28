import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, computer, newGame, play, step } from '../src/game/engine'
import { blockedCall, failedReturn, reading } from './call.js'
import { dealLesson } from './lessons.js'

const solo = ['Vous', 'Ordinateur']
// The long serve lands deep right. None of these cards can answer it.
function blocked(lets) {
  const match = newGame(5, true)
  match.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  match.deck = [17, 18, 20, 22]
  match.lets = lets
  return match
}
const draw = (match) => step(match, { type: 'draw' })

test('La troisième pioche injouable annonce le Let, sans rien annoncer avant', () => {
  let match = blocked([1, 1])
  for (let i = 0; i < 2; i++) {
    match = draw(match)
    assert.equal(blockedCall(match, solo), null)
  }
  match = draw(match)
  const call = blockedCall(match, solo)
  assert.deepEqual([call.kind, call.side, call.who], ['let', 0, 'Vous'])
  assert.deepEqual([call.reason, call.title, call.effect], ['Gêne extérieure', 'Let', 'Point à rejouer'])
  assert.deepEqual(match.scores, [0, 0])
})

test('Une fois le Let utilisé, le même blocage devient une faute et donne le point', () => {
  let match = blocked([0, 1])
  for (let i = 0; i < 3; i++) match = draw(match)
  const call = blockedCall(match, solo)
  assert.deepEqual([call.kind, call.side], ['fault', 0])
  assert.deepEqual([call.reason, call.title], ['Mauvais retour', 'Faute'])
  assert.equal(call.effect, 'Point pour l’ordinateur')
  assert.deepEqual(match.scores, [0, 1])
  assert.equal(blockedCall(match, ['Joueur 1', 'Joueur 2']).effect, 'Point pour le joueur 2')
  assert.equal(blockedCall(match, ['Vous', 'Lina']).effect, 'Point pour Lina')
  // The fault may also end the set or the match.
  for (const phase of ['set', 'over']) assert.equal(blockedCall({ ...match, phase }, solo).kind, 'fault')
  const rival = blockedCall({ ...match, server: 0 }, solo)
  assert.deepEqual([rival.who, rival.effect], ['Ordinateur', 'Point pour vous'])
})

test('Une troisième pioche jouable ne déclenche aucune annonce', () => {
  let match = blocked([1, 1])
  match.deck = [17, 18, 9, 22]
  for (let i = 0; i < 3; i++) match = draw(match)
  assert.equal(match.phase, 'rally')
  assert.equal(blockedCall(match, solo), null)
})

test('Coup gagnant, Challenge OUT et faute de service gardent leur propre fin d’échange', () => {
  const winner = step(dealLesson(1), play(cards[5][1], 46))
  const out = step(dealLesson(2), play(cards[49][0]))
  for (const match of [winner, out]) {
    assert.equal(match.phase, 'point')
    assert.equal(blockedCall(match, solo), null)
  }
  assert.equal(blockedCall({ ...out, top: { ...out.top, move: 'serveOut' } }, solo), null)
})

test('Sur des matchs complets, chaque blocage est annoncé une seule fois et désigne le bon camp', () => {
  const seen = { let: 0, fault: 0 }
  for (let i = 0; i < 12; i++) {
    let match = newGame(5)
    for (let n = 0; n < 4000 && match.phase !== 'over'; n++) {
      const before = match
      match = step(match, match.phase === 'rally' ? computer(match) : { type: 'next' })
      assert.notEqual(match, before)
      const call = match.phase === 'rally' ? null : blockedCall(match, solo)
      const last = match.history.at(-1)
      if (last.move === 'let' && match.phase === 'let') assert.equal(call.kind, 'let')
      if (!call) continue
      seen[call.kind]++
      assert.equal(call.side, match.turn)
      if (call.kind === 'fault') {
        assert.equal(match.lets[call.side], 0)
        assert.equal(last.player, 1 - call.side)
      }
    }
    assert.equal(match.phase, 'over')
  }
  assert.ok(seen.let > 0 && seen.fault > 0)
})

test('Les deux annonces laissent le temps de lire, la faute un peu plus que le Let', () => {
  assert.ok(reading.let >= 3000 && reading.fault > reading.let && reading.fault <= 5000)
})

test('Le volant du mauvais retour touche le filet puis retombe de son côté', () => {
  let previous
  for (let i = 0; i <= 200; i++) {
    const frame = failedReturn(i / 200)
    assert.ok(Object.values(frame).every(Number.isFinite))
    // The net gives way under the cork, but the shuttle never crosses it.
    assert.ok(frame.x < 0 && frame.y < 0 && frame.y > -170)
    if (previous) assert.ok(Math.hypot(frame.x - previous.x, frame.y - previous.y) < 12)
    previous = frame
  }
  assert.ok(failedReturn(0.2).x > -25)
  assert.ok(failedReturn(1).x < -50 && failedReturn(1).y > -45)
})
