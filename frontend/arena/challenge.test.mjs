import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, computer, isRuling, legal, newGame, play, plays, step } from '../src/game/engine'
import { effects, label } from '../src/game/labels'
import { blockedCall } from './call.js'
import { describePoint } from './point.js'
import { matchStats } from './result.js'
import { build, goodLanding, impact, landing, motion, verdict } from './review-scene.js'
import { readMatch } from './save.js'
import { shot } from './strokes.js'

const solo = ['Vous', 'Ordinateur']
const [out, good] = [() => 0.49, () => 0.5]
const challenge = play(cards[48][0])
// The computer has just answered a serve with an ordinary lift.
function lifted(hand = [48, 7, 8, 10, 11, 12, 14]) {
  const g = newGame(5, true)
  const used = new Set([...hand, 16])
  const rest = Array.from({ length: 49 }, (_, i) => i + 5).filter((id) => !used.has(id))
  g.hands = [[...hand], rest.splice(0, 7)]
  g.deck = rest
  g.pile = [16]
  g.top = cards[33][0]
  g.history.push({ player: 1, move: g.top.move, from: g.top.from, zone: g.top.to })
  g.turn = 0
  return g
}

test('Deux Point gagnant, deux Challenge OUT et un seul Challenge', () => {
  const ids = (move) => Object.values(cards).flat().filter((f) => f.move === move).map((f) => f.id)
  assert.deepEqual([ids('winPoint'), ids('calledOut'), ids('challenge')], [[46, 47], [49, 50], [48]])
  assert.equal(label.challenge, 'Challenge')
  assert.match(effects.challenge, /une chance sur deux/)
  assert.ok(isRuling('calledOut') && isRuling('challenge') && !isRuling('joker'))
})

test('Challenge conteste tous les coups techniques, jamais un service ni une carte spéciale', () => {
  const [card] = cards[48]
  for (const top of Object.values(cards).flat()) {
    const ordinary = Boolean(top.from) && !top.move.endsWith('_serv')
    assert.equal(legal(top, card), ordinary, top.move)
    if (top.from) assert.equal(legal({ ...top, winPoint: 46 }, card), false)
  }
})

test('OUT donne le point à celui qui conteste, IN le donne à son adversaire', () => {
  for (const [random, call, scores] of [[out, 'out', [1, 0]], [good, 'in', [0, 1]]]) {
    const before = lifted()
    const after = step(before, challenge, random)
    assert.deepEqual([after.phase, after.top.call, after.scores], ['point', call, scores])
    assert.equal(after.server, call === 'out' ? 0 : 1)
    assert.deepEqual([after.history.at(-2).move, after.history.at(-2).call], ['challenge', call])
    assert.ok(after.pile.includes(48) && !after.hands[0].includes(48))
    assert.equal(after.hands[0].length, 7)
    // The shared card never keeps the answer of a previous rally.
    assert.equal('call' in cards[48][0], false)
    assert.equal('call' in before.history.at(-1), false)
  }
})

test('L’arbitre répond aussi souvent IN que OUT', () => {
  const g = lifted()
  let outs = 0
  for (let i = 0; i < 4000; i++) if (step(g, challenge).top.call === 'out') outs++
  assert.ok(Math.abs(outs - 2000) < 200, outs + ' OUT')
})

test('Le bilan explique la réponse et compte seulement un Challenge réussi', () => {
  const won = step(lifted(), challenge, out)
  const lost = step(lifted(), challenge, good)
  const name = label[lifted().top.move]
  assert.deepEqual(describePoint(won, solo), {
    ids: [48],
    title: 'Challenge · OUT',
    detail: 'Vous avez contesté « ' + name + ' ». L’arbitre annonce OUT, le volant était dehors.',
  })
  assert.match(describePoint(lost, solo).detail, /annonce IN, le volant était bon et l’ordinateur marque\.$/)
  // The same rally seen from the other side of the table.
  assert.match(describePoint(lost, ['Lina', 'Vous']).detail, /^Lina a contesté.*et vous marquez\.$/)
  assert.deepEqual([matchStats(won.history).outs, matchStats(lost.history).outs], [[1, 0], [0, 0]])
  for (const game of [won, lost]) {
    assert.equal(blockedCall(game, solo), null)
    assert.deepEqual(matchStats(game.history).winners, [0, 0])
  }
})

test('Le terrain garde le coup contesté et le ralenti pose le volant sur la ligne ou dehors', () => {
  const g = lifted()
  assert.deepEqual(shot(cards[48][0], 1, g.top).challenged, shot(g.top, 0))
  // The white stripe runs from -40 mm to 0. The mark is 9 mm wide on each side.
  assert.ok(goodLanding - 0.009 > -0.04 && goodLanding + 0.009 < 0)
  assert.ok(landing - 0.009 > 0)
  const { scene, camera, at } = build()
  const { hit, mark } = scene.getObjectByName('Tapis').material.uniforms
  for (const [inside, spot] of [[true, goodLanding], [false, landing], [true, goodLanding]]) {
    at(impact, 'lift', inside)
    assert.equal(hit.value.x, spot)
    assert.equal(mark.value, 1)
    assert.equal(scene.getObjectByName('Volant').position.x, motion(impact, 'lift', spot).x)
    for (const aspect of [390 / 844, 16 / 9]) {
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      at(verdict, 'lift', inside)
      camera.updateMatrixWorld()
      const seen = scene.getObjectByName('Volant').position.clone().set(spot, 0, 0).project(camera)
      assert.ok(Math.abs(seen.x) < 0.45 && Math.abs(seen.y) < 0.64)
    }
  }
})

test('L’ordinateur garde Challenge tant qu’un retour existe et préfère le Joker', () => {
  const only = lifted([48, 46, 47, 49, 50, 7, 8])
  const forced = plays(only).map((f) => f.id)
  assert.deepEqual(forced, [48])
  for (const level of ['beginner', 'intermediate', 'expert']) assert.deepEqual(computer(only, level), challenge)
  const both = lifted([48, 51, 46, 47, 49, 52, 7])
  assert.deepEqual(computer(both, 'intermediate').card, 51)
  const free = lifted([48, 9, 46, 47, 49, 52, 7])
  assert.equal(plays(free).some((f) => f.id === 9), true)
  for (let i = 0; i < 20; i++) assert.equal(computer(free, 'intermediate').card, 9)
})

test('Une partie enregistrée avant la nouvelle carte reprend sans perte', () => {
  const read = (game) =>
    readMatch(() => ({
      getItem: () => JSON.stringify({ mode: 'solo', difficulty: 'intermediate', round: 0, elapsed: 0, game }),
    }))
  const played = step(lifted(), challenge, good)
  played.services = [1, 2, 3, 4]
  const ids = [...played.hands.flat(), ...played.deck, ...played.pile]
  assert.equal(new Set(ids).size, 49)
  assert.equal(read(played).game.top.call, 'in')
  // The former third Point gagnant had already joined a stroke. Swap it for another one.
  const combo = lifted([46, 7, 8, 10, 11, 12, 14])
  combo.pile = [16, 33, 48]
  combo.deck = combo.deck.filter((id) => id !== 48 && id !== 33)
  combo.services = [1, 2, 3, 4]
  combo.top = { ...combo.top, winPoint: 48 }
  combo.history.unshift({ player: 0, move: 'lift', winPoint: 48 }, { player: 0, move: 'point', set: 1, played: [48, 9] })
  const { game } = read(combo)
  assert.deepEqual([game.top.winPoint, game.pile, game.hands[0][0]], [46, [16, 33, 46], 48])
  assert.deepEqual([game.history[0].winPoint, game.history[1].played], [46, [46, 9]])
  assert.deepEqual([...game.hands.flat(), ...game.deck, ...game.pile].sort((a, b) => a - b), ids.sort((a, b) => a - b))
  assert.equal(read({ ...played, top: { ...played.top, call: undefined } }), null)
})
