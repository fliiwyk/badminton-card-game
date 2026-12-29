import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, computer, newGame, play, setCap, step } from '../src/game/engine'
import { dealLesson } from './lessons.js'
import { describePoint } from './point.js'
import { matchPoints, pointSummary, strokeCount } from './rallies.js'
import { matchStats } from './result.js'
import { shot } from './strokes.js'

const names = ['Vous', 'Ordinateur']

test('Chaque point revu reprend le score, les cartes et l’explication du match', () => {
  const moves = new Set()
  for (const [i, goal] of [5, 8, 15, 5, 8, 15].entries()) {
    let game = newGame(goal, false, i % 2)
    const live = []
    while (game.phase !== 'over') {
      const before = game
      game = step(game, game.phase === 'rally' ? computer(game) : { type: 'next' })
      if (!['point', 'set', 'over'].includes(game.phase)) continue
      live.push({ before: before.scores, sets: before.sets, game, summary: describePoint(game, names) })
    }
    const history = structuredClone(game.history)
    const points = matchPoints(game)
    assert.equal(points.length, live.length)
    for (const [n, point] of points.entries()) {
      const { before, sets, game: then, summary } = live[n]
      assert.deepEqual([point.before, point.score, point.sets], [before, then.scores, sets])
      assert.equal(point.winner, then.server)
      assert.equal(point.rank, then.scores[0] + then.scores[1])
      assert.ok(Math.max(...point.score) <= setCap(goal))
      const { title, detail, ids } = pointSummary(point, names)
      assert.deepEqual([title, detail], [summary.title, summary.detail])
      // The two service cards sharing a face look the same on the table.
      if (summary.ids[0] > 4) assert.deepEqual(ids, summary.ids)
      const strokes = point.steps.filter((s) => s.face)
      assert.ok(strokes[0].face.move.endsWith('_serv'))
      assert.deepEqual(strokes.at(-1).face.call, then.top.call)
      for (const { player, face, previous } of strokes) {
        moves.add(face.move)
        assert.ok(cards[face.id].some((f) => f.move === face.move && f.from === face.from && f.to === face.to))
        if (face.winPoint !== undefined) assert.equal(cards[face.winPoint][0].move, 'winPoint')
        const drawn = shot(face, 1 - player, previous)
        assert.ok(drawn.start || drawn.challenged || drawn.failedService || face.move === 'joker')
      }
    }
    const longest = Math.max(...points.map(strokeCount))
    assert.ok(longest <= matchStats(game.history).longest)
    // Watching a point never changes the finished match.
    assert.deepEqual(game.history, history)
  }
  assert.ok(moves.size > 12)
})

test('Un échange rejoué après un Let ne compte pas comme un point à revoir', () => {
  let game = newGame(5, true)
  const { top } = game
  game.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  game.deck = [17, 18, 20, 22]
  for (let i = 0; i < 3; i++) game = step(game, { type: 'draw' })
  assert.equal(game.phase, 'let')
  assert.deepEqual(matchPoints(game), [])
  game = step(game, { type: 'next' })
  const service = game.history.at(-1).move
  game.top = top
  game.lets = [0, 0]
  game.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  game.deck = [17, 18, 20, 22]
  for (let i = 0; i < 3; i++) game = step(game, { type: 'draw' })
  const [point, ...others] = matchPoints(game)
  assert.equal(others.length, 0)
  assert.deepEqual(point.steps.map((s) => s.draws ?? s.face.move), [service, 3])
  assert.match(pointSummary(point, names).detail, /aucun retour en trois pioches/)
})

test('Une combinaison garde ses deux cartes et le OUT suivant son coup contesté', () => {
  const [combo] = matchPoints(step(dealLesson(1), play(cards[5][1], 46)))
  assert.deepEqual(pointSummary(combo, names).ids, [5, 46])
  const [out] = matchPoints(step(dealLesson(2), play(cards[49][0])))
  const { face, previous } = out.steps.at(-1)
  assert.deepEqual([face.id, previous.id, previous.winPoint], [49, 10, 47])
  assert.equal(shot(face, 1, previous).challenged.golden, true)
})
