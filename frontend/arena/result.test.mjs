import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, newGame, play, setCap, step, computer } from '../src/game/engine'
import { dealLesson } from './lessons.js'
import {
  matchClock,
  matchPoint,
  matchPointLabel,
  matchStats,
  setStats,
  scoreState,
  startsMoneytime,
} from './result.js'
import { hallLevel, musicLevel } from './mix.js'
import { setResult, titleOpacity } from './interval.js'

test('Le bandeau présente le vainqueur en premier sans inverser le tableau des sets', () => {
  const points = Object.freeze([14, 16])
  const title = setResult(1, 'Ordinateur', points, 1)
  assert.equal(title.title, 'Premier set remporté par l’ordinateur')
  assert.deepEqual(title.points, [16, 14])
  assert.equal(setResult(1, 'Vous', [8, 4], 0).title, 'Premier set remporté par vous')
  assert.equal(setResult(2, 'Joueur 1', [21, 20], 0).title, 'Deuxième set remporté par le joueur 1')
  assert.equal(setResult(2, 'Joueur 2', points, 1).title, 'Deuxième set remporté par le joueur 2')
  assert.equal(titleOpacity(-0.4), 0)
  assert.equal(titleOpacity(0.5), 1)
  assert.equal(titleOpacity(0.93), 0)
})

test('Chaque format annonce les volants de match des deux côtés avant le point décisif', () => {
  for (const goal of [5, 8, 15]) {
    const n = goal - 1
    assert.equal(matchPoint([n - 1, n - 1], goal), '')
    assert.equal(matchPoint([n, 0], goal), 'left')
    assert.equal(matchPoint([1, n], goal), 'right')
    assert.equal(matchPoint([n, n], goal), '')
    assert.equal(scoreState([n, n], goal), 'deuce')
    assert.equal(matchPoint([n, goal], goal), 'right')
    assert.equal(matchPoint([goal, n], goal), 'left')
    assert.equal(scoreState([goal, goal], goal), 'deuce')
    assert.equal(matchPoint([goal + 1, n], goal), '')
    assert.equal(matchPoint([n, goal + 1], goal), '')
  }
  const solo = ['Vous', 'Ordinateur']
  assert.equal(matchPointLabel('left', solo, [0, 0]), 'Volant de set pour vous')
  assert.equal(matchPointLabel('right', solo, [1, 0]), 'Volant de set pour l’ordinateur')
  assert.equal(matchPointLabel('left', solo, [1, 0]), 'Volant de match pour vous')
  assert.equal(matchPointLabel('right', solo, [0, 1]), 'Volant de match pour l’ordinateur')
  assert.equal(matchPointLabel('right', ['Joueur 1', 'Joueur 2'], [1, 1]), 'Volant de match pour le joueur 2')
  assert.match(matchPointLabel('deuce', solo), /Égalité/)
  assert.equal(scoreState([19, 19], 15), 'deuce')
  assert.equal(scoreState([19, 20], 15), 'right')
  assert.equal(scoreState([20, 20], 15), 'both')
  for (const [goal, cap] of [[5, 10], [8, 15], [15, 21]]) {
    assert.equal(scoreState([cap - 1, cap - 1], goal), 'both')
    assert.equal(matchPointLabel('both', solo, [0, 0], goal), 'Point décisif · Le premier à ' + cap + ' gagne')
    assert.equal(scoreState([cap, cap - 1], goal), '')
  }
  assert.equal(scoreState([21, 20], 15), '')
})

test('Le service et le slice gagnant font deux frappes, y compris avec la carte bonus', () => {
  const match = step(dealLesson(1), play(cards[5][1], 46))
  assert.deepEqual(matchStats(match.history), {
    hits: [1, 1],
    winners: [1, 0],
    outs: [0, 0],
    smashes: [0, 0],
    faults: [0, 0],
    longest: 2,
    points: [0],
  })
})

test('Le OUT annule le point gagnant, sans ajouter de frappe au service, à l’amorti et au lift', () => {
  const match = step(dealLesson(2), play(cards[49][0]))
  assert.deepEqual(matchStats(match.history), {
    hits: [1, 2],
    winners: [0, 0],
    outs: [1, 0],
    smashes: [0, 0],
    faults: [0, 0],
    longest: 3,
    points: [0],
  })
})

test('Un OUT sur Smash gagnant conserve la frappe et attribue le point et le challenge au réceptionneur', () => {
  const game = newGame(7, true)
  game.hands[0] = [53, 7, 8, 10, 11, 12, 14]
  game.hands[1] = [50, 6, 9, 13, 15, 16, 17]
  const smash = step(game, play(cards[53][0]))
  const res = step(smash, play(cards[50][0]))
  assert.deepEqual(matchStats(res.history), {
    hits: [1, 1],
    winners: [0, 0],
    outs: [0, 1],
    smashes: [0, 0],
    faults: [0, 0],
    longest: 2,
    points: [1],
  })
})

test('Le smash spécial compte pour une frappe gagnante, les pioches et décisions pour aucune', () => {
  const g = newGame(5, true)
  g.hands[0] = [53, 7, 8, 10, 11, 12, 14]
  g.hands[1] = [5, 6, 9, 13, 15, 16, 17]
  const first = step(g, play(cards[53][0]))
  const next = newGame(5, true)
  next.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  next.deck = [17, 18, 20, 22]
  next.lets = [0, 0]
  const last = [1, 2, 3].reduce((state) => step(state, { type: 'draw' }), next)
  const log = [...first.history, ...last.history]
  const copy = structuredClone(log)
  assert.deepEqual(matchStats(log), {
    hits: [1, 2],
    winners: [1, 0],
    outs: [0, 0],
    smashes: [1, 0],
    faults: [0, 0],
    longest: 2,
    points: [0, 1],
  })
  assert.deepEqual(log, copy)
})

test('Un échange rejoué compte ses coups et sa longueur, sans point ni segment', () => {
  const stats = matchStats([
    { player: 1, move: 'long_serv', from: 'midLeft' },
    { player: 0, move: 'clear', from: 'longLeft' },
    { player: 1, move: 'smash', from: 'longLeft' },
    { player: 0, move: 'draw' },
    { player: 0, move: 'let', set: 1 },
    { player: 1, move: 'short_serv', from: 'midLeft' },
    { player: 0, move: 'serveOut' },
    { player: 0, move: 'point', set: 1 },
  ])
  assert.deepEqual(stats.hits, [1, 3])
  assert.equal(stats.longest, 3)
  assert.deepEqual(stats.points, [0])
  assert.deepEqual(stats.smashes, [0, 0])
  assert.deepEqual(stats.faults, [0, 1])
})

test('Les segments du bilan correspondent au score et à l’ordre des points d’un match complet', () => {
  let g = newGame(15)
  const expected = []
  for (let i = 0; i < 3000 && g.phase !== 'over'; i++) {
    g = step(g, g.phase === 'rally' ? computer(g) : { type: 'next' })
    if (!['rally', 'let'].includes(g.phase)) expected.push(g.server)
  }
  assert.equal(g.phase, 'over')
  const { points, hits, winners, outs, longest } = matchStats(g.history)
  assert.deepEqual(points, expected)
  assert.ok(longest >= 1 && longest <= hits[0] + hits[1])
  for (const side of [0, 1]) {
    const total = g.sets.reduce((sum, score) => sum + score[side], 0)
    assert.equal(points.filter((s) => s === side).length, total)
    assert.ok(winners[side] + outs[side] <= total)
  }
})

test('Le chrono cumule les phases actives, se fige au résultat et repart à zéro à la revanche', () => {
  const timer = matchClock()
  timer.run(false, 40)
  timer.run(true, 1000)
  timer.run(true, 2100)
  timer.run(false, 60500)
  timer.run(false, 180000)
  assert.equal(timer.display(), '00:59')
  timer.run(true, 200000)
  timer.run(false, 201500)
  assert.equal(timer.display(), '01:01')
  timer.run(true, 202000)
  timer.run(false, 3802000)
  assert.equal(timer.display(), '01:01:01')
  assert.equal(matchClock().display(), '00:00')
})

test('Le volant de match atténue la musique et respecte la coupure du Challenge OUT et le mode muet', () => {
  assert.ok(musicLevel(45, false, true) < musicLevel(45, false))
  assert.ok(musicLevel(45, false, true) > 0)
  assert.equal(musicLevel(100, true, true), 0)
  assert.equal(musicLevel(0, false, true), 0)
})

test('Moneytime tombe une seule fois à 4–4, 7–7 ou 14–14, jamais au point décisif', () => {
  for (const goal of [5, 8, 15]) {
    const n = goal - 1
    assert.equal(startsMoneytime([n, n - 1], goal), false)
    assert.equal(startsMoneytime([n + 1, n], goal), false)
    for (let score = 0; score < setCap(goal); score++) {
      const pair = [score, score]
      assert.equal(startsMoneytime(pair, goal), score === n)
      if (startsMoneytime(pair, goal)) assert.equal(scoreState(pair, goal), 'deuce')
    }
    assert.equal(scoreState([setCap(goal) - 1, setCap(goal) - 1], goal), 'both')
  }
  assert.equal(hallLevel(0, 'moneytime'), 0)
  assert.ok(hallLevel(20, 'moneytime') > hallLevel(20, 'play'))
  assert.ok(hallLevel(20, 'moneytime') < 2 * hallLevel(20, 'play'))
})

test('Les statistiques rangent la faute au serveur et le smash non retourné dans son set', () => {
  const sets = setStats([
    { player: 0, move: 'long_serv', from: 'midRight' },
    { player: 1, move: 'serveOut' },
    { player: 1, move: 'point', set: 1 },
    { player: 1, move: 'long_serv', from: 'midRight' },
    { player: 0, move: 'smash', from: 'longRight' },
    { player: 1, move: 'draw' },
    { player: 0, move: 'point', set: 2 },
  ])
  assert.deepEqual(sets[0].faults, [1, 0])
  assert.deepEqual(sets[0].smashes, [0, 0])
  assert.deepEqual(sets[1].faults, [0, 0])
  assert.deepEqual(sets[1].smashes, [1, 0])
  assert.deepEqual(
    sets.map((s) => s.longest),
    [1, 2],
  )
})
