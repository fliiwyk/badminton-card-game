import { test } from 'node:test'
import { printOrder } from '../src/game/printed'
import { position, onCard } from '../src/game/layout'
import { shotName } from '../src/game/labels'
import assert from 'node:assert/strict'
import {
  cards,
  computer,
  drawsLeft,
  formats,
  hasWon,
  legal,
  newGame,
  play,
  plays,
  setCap,
  setNumber,
  setWins,
  step,
  winningOptions,
  zones,
  type Face,
  type Game,
  type Zone,
} from '../src/game/engine'

test('53 cartes, aucune face fantôme, réception du premier service', () => {
  const g = newGame(15, true)
  assert.equal(Object.keys(cards).length, 53)
  assert.equal(g.deck.length, 35)
  assert.equal(g.top.to, 'longRight')
  assert.deepEqual(
    plays(g).map((c) => c.id),
    [9, 16, 5, 51],
  )
  assert.equal(step(g, { type: 'draw' }), g)
  assert.equal(step(g, play(cards[9][0])), g)
  assert.equal(step(g, play(cards[6][1])), g)
  const r = step(g, play(cards[9][1]))
  assert.equal(r.turn, 1)
  assert.equal(r.top.move, 'clear')
  assert.equal(g.hands[0].length, 7)
  assert.equal(r.deck.length, 34)
})

test('service, joker, contestation et défense', () => {
  assert.equal(legal(cards[1][1], cards[52][0]), true)
  assert.equal(legal(cards[1][1], cards[53][0]), false)
  assert.equal(legal(cards[2][1], cards[53][0]), true)
  assert.equal(legal(cards[51][0], cards[11][0]), true)
  assert.equal(legal(cards[51][0], cards[9][0]), false)
  assert.equal(legal({ ...cards[5][1], winPoint: 46 }, cards[49][0]), true)
  assert.equal(legal(cards[11][0], cards[18][1]), true)
  assert.equal(legal(cards[1][1], cards[46][0]), false)
})

test('100 matchs complets, conservation du paquet, parité, sets et fin', () => {
  const all = Array.from({ length: 53 }, (_, i) => i + 1)
  for (let n = 0; n < 100; n++) {
    let g = newGame(15)
    let steps = 0
    while (g.phase !== 'over') {
      const after = step(g, g.phase === 'rally' ? computer(g) : { type: 'next' })
      assert.notEqual(after, g)
      assert.ok(++steps < 8000)
      assert.deepEqual(
        [...after.services, ...after.deck, ...after.hands.flat(), ...after.pile].sort((a, b) => a - b),
        all,
      )
      if (g.phase === 'set') {
        assert.deepEqual(after.scores, [0, 0])
        assert.deepEqual(after.lets, [1, 1])
        assert.deepEqual(
          after.hands.map((h) => h.length),
          [7, 7],
        )
        assert.equal(after.deck.length, 35)
        assert.equal(after.server, g.server)
        assert.equal(after.turn, 1 - g.server)
        assert.equal(setNumber(after), g.sets.length + 1)
        assert.deepEqual(after.sets, g.sets)
        assert.equal(after.history.length, g.history.length + 1)
      }
      if (g.phase === 'point' || g.phase === 'let') {
        assert.equal(after.turn, 1 - g.server)
        assert.equal(after.top.to?.endsWith('Right'), g.scores[g.server] % 2 === 0)
        for (const [side, hand] of g.hands.entries()) {
          assert.equal(after.hands[side].length, Math.max(7, hand.length))
          assert.deepEqual(after.hands[side].slice(0, hand.length), hand)
        }
      }
      g = after
    }
    assert.ok(g.sets.length === 2 || g.sets.length === 3)
    assert.equal(setWins(g.sets)[g.server], 2)
    for (const scores of g.sets) {
      const high = Math.max(...scores)
      const low = Math.min(...scores)
      assert.ok(high >= 15 && high <= 21)
      assert.ok(high - low >= 2 || (high === 21 && low === 20))
      if (high > 15) assert.ok(high - low <= 2)
    }
    assert.equal(step(g, { type: 'next' }), g)
  }
})

test('une troisième pioche peut encore sauver le volant', () => {
  let g = newGame(5, true)
  g.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  g.deck = [17, 18, 5, 20]
  for (let i = 0; i < 3; i++) g = step(g, { type: 'draw' })
  assert.equal(g.phase, 'rally')
  assert.equal(plays(g)[0].id, 5)
  assert.equal(g.hands[0].length, 10)
  assert.equal(step(g, { type: 'draw' }), g)
  assert.equal(step(g, play(cards[5][1])).turn, 1)
})

// The seven cards in hand and the four in the deck cannot return this service.
function blockedDeal(lets: [number, number] = [1, 1]) {
  const g = newGame(5, true)
  g.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  g.deck = [17, 18, 20, 22]
  g.lets = lets
  return g
}
const drawThree = (g: Game) => [1, 2, 3].reduce((state) => step(state, { type: 'draw' }), g)

test('Let · le premier blocage du set annule l’échange, garde le score, le service et les cartes', () => {
  const start = blockedDeal()
  start.scores = [2, 2]
  const g = drawThree(start)
  assert.equal(g.phase, 'let')
  assert.deepEqual(g.scores, [2, 2])
  assert.equal(g.server, 1)
  assert.deepEqual(g.lets, [0, 1])
  assert.deepEqual(start.lets, [1, 1])
  assert.match(g.pointReason, /Trois pioches.*Let/)
  assert.equal(step(g, { type: 'draw' }), g)
  assert.equal(step(g, play(cards[7][0])), g)
  assert.equal(setNumber(g), 1)
  const next = step(g, { type: 'next' })
  assert.equal(next.phase, 'rally')
  assert.equal(next.server, 1)
  assert.equal(next.turn, 0)
  assert.equal(next.draws, 0)
  assert.ok(next.top.to?.endsWith('Right'))
  assert.notEqual(next.top.id, g.top.id)
  assert.deepEqual(next.hands[0], [7, 8, 10, 11, 12, 14, 15, 17, 18, 20])
  assert.deepEqual(next.hands[1], g.hands[1])
  assert.deepEqual(next.lets, [0, 1])
})

test('Let · un seul par joueur, valable au volant de match, rendu à chaque nouveau set', () => {
  const last = blockedDeal([1, 0])
  last.scores = [2, 4]
  last.sets = [[1, 5]]
  assert.equal(drawThree(last).phase, 'let')
  const spent = blockedDeal([0, 1])
  spent.scores = [2, 4]
  spent.sets = [[1, 5]]
  const over = drawThree(spent)
  assert.equal(over.phase, 'over')
  assert.deepEqual(over.scores, [2, 5])
  spent.sets = []
  const set = drawThree(spent)
  assert.equal(set.phase, 'set')
  assert.deepEqual(step(set, { type: 'next' }).lets, [1, 1])
})

test('Let · le serveur bloqué utilise le sien, garde le service et la pioche vide compte aussi', () => {
  const g = newGame(5, true)
  g.server = 0
  g.turn = 1
  g.hands = [
    [46, 47, 49],
    [5, 7, 8],
  ]
  g.deck = []
  const blocked = step(g, play(cards[5][1]))
  assert.equal(blocked.phase, 'let')
  assert.match(blocked.pointReason, /Pioche épuisée.*Let/)
  assert.deepEqual(blocked.scores, [0, 0])
  assert.deepEqual(blocked.lets, [0, 1])
  assert.equal(blocked.server, 0)
  assert.deepEqual(blocked.history.at(-1)?.played, [5])
  assert.equal(step(blocked, { type: 'next' }).server, 0)
})

test('Let · aucun secours contre Point gagnant, Smash gagnant ou Faute de service', () => {
  for (const action of [play(cards[5][1], 46), play(cards[53][0])]) {
    const g = step(sliceDeal(false), action)
    assert.equal(g.phase, 'point')
    assert.deepEqual(g.scores, [1, 0])
    assert.deepEqual(g.lets, [1, 1])
  }
  const fault = sliceDeal(false)
  const g = step(fault, play(cards[52][0]))
  assert.deepEqual([g.phase, g.scores, g.lets], ['point', [1, 0], [1, 1]])
})

test('Let · jamais plus d’un par joueur et par set, une partie d’avant la règle reçoit les siens', () => {
  let total = 0
  for (const goal of formats) {
    for (let n = 0; n < 20; n++) {
      let g = newGame(goal)
      while (g.phase !== 'over') g = step(g, g.phase === 'rally' ? computer(g) : { type: 'next' })
      for (let set = 1; set <= g.sets.length; set++) {
        const used = g.history.filter((entry) => entry.move === 'let' && entry.set === set)
        assert.ok(used.length <= 2)
        assert.equal(new Set(used.map((entry) => entry.player)).size, used.length)
        total += used.length
      }
    }
  }
  assert.ok(total > 0)
  const { lets, ...old } = blockedDeal()
  assert.deepEqual(lets, [1, 1])
  const g = drawThree(old as Game)
  assert.equal(g.phase, 'let')
  assert.deepEqual(g.lets, [0, 1])
})

test('sans Let, après trois pioches blanches, un seul point puis le gagnant sert', () => {
  let g = newGame(5, true)
  g.lets = [0, 1]
  g.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  g.deck = [17, 18, 20, 22]
  for (let i = 0; i < 3; i++) g = step(g, { type: 'draw' })
  assert.equal(g.phase, 'point')
  assert.deepEqual(g.scores, [0, 1])
  assert.equal(step(g, { type: 'draw' }), g)
  const next = step(g, { type: 'next' })
  assert.equal(next.server, 1)
  assert.equal(next.turn, 0)
  assert.equal(next.top.to?.endsWith('Left'), true)
  assert.deepEqual(next.hands[0], [7, 8, 10, 11, 12, 14, 15, 17, 18, 20])
  assert.deepEqual(next.deck, g.deck)
})

function remainingCards(hands: number[][]) {
  const held = new Set(hands.flat())
  return Object.keys(cards)
    .map(Number)
    .filter((id) => id > 4 && !held.has(id))
}

test('les deux joueurs gardent leurs neuf cartes, puis jouent jusqu’à sept sans remplacement', () => {
  const g = newGame(5, true)
  g.services = [4, 1, 3, 2]
  g.hands = [
    [53, 9, 13, 7, 8, 15, 12, 16, 11, 14],
    [49, 44, 10, 20, 22, 23, 26, 29, 30, 31],
  ]
  g.deck = remainingCards(g.hands)
  const point = step(step(g, play(cards[53][0])), play(cards[49][0]))
  const next = step(point, { type: 'next' })
  assert.deepEqual(
    next.hands,
    g.hands.map((hand) => hand.slice(1)),
  )
  assert.deepEqual(next.deck.slice(0, -2), g.deck)
  assert.deepEqual(
    next.deck.slice(-2).sort((a, b) => a - b),
    [49, 53],
  )

  const eight = step(step(next, play(cards[9][0])), play(cards[29][0]))
  assert.deepEqual(
    eight.hands.map((hand) => hand.length),
    [8, 8],
  )
  const seven = step(step(eight, play(cards[8][0])), play(cards[10][1]))
  assert.deepEqual(
    seven.hands.map((hand) => hand.length),
    [7, 7],
  )
  assert.deepEqual(seven.deck, next.deck)
  const refill = step(seven, play(cards[13][1]))
  assert.deepEqual(refill.hands[0], [...seven.hands[0].slice(1), seven.deck[0]])
  assert.deepEqual(refill.deck, seven.deck.slice(1))
})

test('au service suivant, seule la main incomplète pioche après recyclage des cartes jouées', () => {
  const g = sliceDeal(false)
  g.hands[1].push(...g.deck.splice(0, 2))
  g.pile = g.deck.splice(0)
  const point = step(g, play(cards[5][1], 46))
  assert.equal(point.phase, 'point')
  assert.equal(point.hands[0].length, 5)
  const next = step(point, { type: 'next' })
  assert.deepEqual(next.hands[1], point.hands[1])
  assert.deepEqual(next.hands[0].slice(0, 5), point.hands[0])
  assert.equal(next.hands[0].length, 7)
  assert.equal(next.deck.length, point.pile.length - 2)
})

test('dix cartes en main, trois nouveaux essais pour répondre au service, puis treize cartes conservées', () => {
  const g = newGame(5, true)
  g.phase = 'point'
  g.lets = [0, 0]
  g.scores = [1, 4]
  g.services = [2, 1, 3, 4]
  g.hands[0] = [7, 8, 10, 11, 12, 14, 15, 17, 18]
  g.hands[1] = [6, 9, 13, 16, 19, 21, 22]
  g.deck = remainingCards(g.hands)
  const nine = step(g, { type: 'next' })
  assert.equal(nine.phase, 'rally')
  assert.equal(drawsLeft(nine), 3)
  assert.deepEqual(plays(step(nine, { type: 'draw' })), [cards[5][1]])
  g.hands[0].push(5)
  g.deck = remainingCards(g.hands)
  const playable = step(g, { type: 'next' })
  assert.equal(playable.phase, 'rally')
  assert.equal(step(playable, { type: 'draw' }), playable)
  assert.deepEqual(plays(playable), [cards[5][1]])
  g.hands[0][9] = 20
  g.goal = 8
  const misses = [23, 25, 26]
  g.deck = [...misses, ...remainingCards(g.hands).filter((id) => !misses.includes(id))]
  let blocked = step(g, { type: 'next' })
  for (let i = 0; i < 3; i++) {
    assert.equal(blocked.phase, 'rally')
    assert.equal(drawsLeft(blocked), 3 - i)
    blocked = step(blocked, { type: 'draw' })
  }
  assert.equal(blocked.phase, 'point')
  assert.deepEqual(blocked.scores, [1, 5])
  assert.deepEqual(blocked.hands[0], [...g.hands[0], ...misses])
  assert.deepEqual(step(blocked, { type: 'next' }).hands, blocked.hands)
})

test('le lob sauve le service court des deux côtés et le mi-court, sans déroger aux zones', () => {
  const blocked = newGame(15)
  blocked.top = cards[3][0]
  blocked.hands[0] = [38, 34, 10, 43, 25, 33, 15, 41, 12, 8]
  assert.deepEqual(plays(blocked), [cards[34][0]])
  assert.equal(step(blocked, { type: 'draw' }), blocked)
  for (const i of [0, 1]) {
    assert.equal(legal(cards[1][i], cards[34][i]), true)
    assert.equal(legal(cards[1][i], cards[34][1 - i]), false)
    assert.equal(legal(cards[2][i], cards[34][i]), false)
    assert.equal(legal(cards[1][i], cards[10][i]), false)
  }
  assert.equal(legal(cards[31][0], cards[16][0]), true)
  assert.equal(legal(cards[11][0], cards[34][1]), true)
  assert.equal(legal(cards[17][0], cards[34][1]), true)
  assert.equal(legal(cards[5][0], cards[17][0]), false)
  assert.equal(legal(cards[5][0], cards[10][0]), true)
  assert.equal(legal(cards[7][0], cards[19][1]), false)
  assert.equal(legal(cards[29][0], cards[19][1]), true)
  assert.equal(legal(cards[7][0], cards[37][1]), true)
})

test('le Smash gagnant attend uniquement un OUT déjà en main, sans pioche ni double point', () => {
  const g = sliceDeal(true)
  assert.equal(legal(cards[5][1], cards[49][0]), false)
  assert.equal(legal(cards[11][0], cards[49][0]), false)
  assert.equal(legal(cards[49][0], cards[50][0]), false)
  assert.equal(legal(cards[51][0], cards[49][0]), false)
  const smash = step(g, play(cards[53][0]))
  assert.equal(smash.phase, 'rally')
  assert.deepEqual(smash.scores, [0, 0])
  assert.deepEqual(plays(smash), [cards[49][0]])
  assert.equal(step(smash, { type: 'draw' }), smash)
  const out = step(smash, computer(smash))
  assert.deepEqual(out.scores, [0, 1])
  assert.equal(out.server, 1)
  assert.match(out.pointReason, /smash gagnant/)
  assert.deepEqual(step(sliceDeal(false), play(cards[53][0])).scores, [1, 0])
})

function sliceDeal(out: boolean) {
  const g = newGame(5, true)
  g.hands = [
    [5, 46, 47, 51, 52, 53, 12],
    [8, 10, 14, 16, 20, 33, out ? 49 : 25],
  ]
  g.deck = remainingCards(g.hands)
  return g
}

test('Slice + Point gagnant est un seul coup qui conserve sa trajectoire et utilise deux cartes', () => {
  const g = sliceDeal(false)
  assert.deepEqual(winningOptions(g), [cards[5][1]])
  const after = step(g, play(cards[5][1], 47))
  assert.equal(after.phase, 'point')
  assert.deepEqual(after.scores, [1, 0])
  assert.deepEqual(after.top, { ...cards[5][1], winPoint: 47 })
  assert.deepEqual(after.pile, [5, 47])
  assert.equal(after.hands[0].length, 7)
  assert.equal(after.deck.length, g.deck.length - 2)
  assert.ok(after.hands[0].includes(46))
  assert.deepEqual(
    after.history.map((h) => h.move),
    ['long_serv', 'slice', 'point'],
  )
  assert.equal(after.history[1].winPoint, 47)
  assert.match(after.pointReason, /Slice gagnant/)
  assert.equal('winPoint' in cards[5][1], false)
  assert.equal(step(after, { type: 'draw' }), after)
  const next = step(after, { type: 'next' })
  assert.equal(next.server, 0)
  assert.equal(next.top.winPoint, undefined)
  assert.ok(next.deck.includes(5) && next.deck.includes(47))
})

test('Seul OUT déjà en main peut contrer un slice gagnant, même au volant de match', () => {
  const g = sliceDeal(true)
  g.scores = [4, 5]
  g.sets = [[1, 5]]
  const shot = step(g, play(cards[5][1], 46))
  assert.deepEqual(shot.scores, [4, 5])
  assert.deepEqual(plays(shot), [cards[49][0]])
  assert.equal(step(shot, { type: 'draw' }), shot)
  assert.equal(step(shot, play(cards[10][1])), shot)
  assert.deepEqual(computer(shot), play(cards[49][0]))
  const out = step(shot, computer(shot))
  assert.equal(out.phase, 'over')
  assert.deepEqual(out.scores, [4, 6])
  assert.deepEqual(out.pile, [5, 46, 49])
  assert.match(out.pointReason, /Challenge OUT.*slice gagnant/)
  assert.equal(step(out, play(cards[49][0])), out)
})

test('À égalité, le premier point donne le service et le deuxième donne la victoire', () => {
  for (const goal of formats) {
    const g = sliceDeal(false)
    g.goal = goal
    g.scores = [goal - 1, goal - 1]
    const lead = step(g, play(cards[5][1], 46))
    assert.deepEqual(lead.scores, [goal, goal - 1])
    assert.equal(lead.phase, 'point')
    const next = step(lead, { type: 'next' })
    assert.equal(next.phase, 'rally')
    assert.equal(next.server, 0)
    assert.equal(next.turn, 1)
    assert.ok(next.top.to?.endsWith(goal % 2 ? 'Left' : 'Right'))
    const win = step({ ...g, scores: lead.scores }, play(cards[5][1], 46))
    assert.deepEqual(win.scores, [goal + 1, goal - 1])
    assert.equal(win.phase, 'set')
    assert.deepEqual(win.sets, [[goal + 1, goal - 1]])
    assert.equal(step(win, { type: 'next' }).server, 0)
    const tied = sliceDeal(true)
    tied.goal = goal
    tied.scores = lead.scores
    const equalizer = step(step(tied, play(cards[5][1], 46)), play(cards[49][0]))
    assert.deepEqual(equalizer.scores, [goal, goal])
    assert.equal(equalizer.phase, 'point')
    assert.equal(step(equalizer, { type: 'next' }).server, 1)
  }
})

test('À un set partout, il faut une troisième manche avec une nouvelle distribution', () => {
  const g = sliceDeal(true)
  g.goal = 15
  g.sets = [[15, 9]]
  g.scores = [13, 14]
  const tied = step(step(g, play(cards[5][1], 46)), play(cards[49][0]))
  assert.equal(tied.phase, 'set')
  assert.deepEqual(tied.sets, [
    [15, 9],
    [13, 15],
  ])
  assert.deepEqual(setWins(tied.sets), [1, 1])
  assert.equal(setNumber(tied), 2)
  const last = step(tied, { type: 'next' })
  assert.equal(setNumber(last), 3)
  assert.equal(last.server, 1)
  assert.deepEqual(last.scores, [0, 0])
  assert.deepEqual(
    last.hands.map((h) => h.length),
    [7, 7],
  )
  assert.equal(last.draws, 0)
  assert.equal(last.pile.length, 0)
  assert.equal(last.deck.length, 35)
  assert.deepEqual(g.sets, [[15, 9]])
  assert.deepEqual(last.history.slice(0, -1), tied.history)
})

test('Les sets se jouent en 5, 8 ou 15 points avec deux points d’écart et 10–9, 15–14 ou 21–20 au maximum', () => {
  assert.deepEqual(
    formats.map((goal) => [goal, setCap(goal)]),
    [
      [5, 10],
      [8, 15],
      [15, 21],
    ],
  )
  for (const goal of formats) {
    const last = setCap(goal) - 1
    assert.equal(hasWon(goal, goal - 2, goal), true)
    for (let low = goal - 1; low < last; low++) {
      assert.equal(hasWon(low + 1, low, goal), false)
      assert.equal(hasWon(low + 2, low, goal), true)
    }
    assert.equal(hasWon(last, last, goal), false)
    assert.equal(hasWon(last + 1, last, goal), true)
  }
})

test('À 9–9, 14–14 ou 20–20 selon le format, le prochain point tranche des deux côtés, y compris sur un OUT', () => {
  for (const [goal, out] of formats.flatMap((n) => [[n, false], [n, true]] as const)) {
    const g = sliceDeal(out)
    g.goal = goal
    const last = setCap(goal) - 1
    g.scores = [last, last]
    g.sets = [
      [goal, 3],
      [2, goal],
    ]
    const attack = step(g, play(cards[5][1], 46))
    const win = out ? step(attack, play(cards[49][0])) : attack
    assert.deepEqual(win.scores, out ? [last, last + 1] : [last + 1, last])
    assert.equal(win.phase, 'over')
    assert.equal(step(win, { type: 'next' }), win)
  }
})

test('Point gagnant ne peut être joué seul, ni avec un coup interdit, une spéciale ou une carte absente', () => {
  const g = sliceDeal(true)
  assert.equal(step(g, play(cards[5][0], 46)), g)
  assert.equal(step(g, play(cards[51][0], 46)), g)
  assert.equal(step(g, play(cards[52][0], 46)), g)
  assert.equal(step(g, play(cards[53][0], 46)), g)
  assert.equal(step(g, play(cards[5][1], 48)), g)
  const without = { ...g, hands: [g.hands[0].filter((id) => id !== 47), g.hands[1]] as typeof g.hands }
  assert.equal(step(without, play(cards[5][1], 47)), without)
  assert.equal(step(g, play(cards[5][1], 5)), g)
  assert.equal(step(g, play(cards[5][1], 51)), g)
  g.top = cards[5][1]
  g.hands[0] = [46, 47]
  assert.deepEqual(plays(g), [])
  assert.equal(step(g, play(cards[46][0])), g)
  assert.deepEqual(computer(g), { type: 'draw' })
  assert.notEqual(step(g, { type: 'draw' }), g)
})

test('On peut garder Point gagnant, le même moteur permet à l’ordinateur de l’associer', () => {
  const g = sliceDeal(false)
  const shot = step(g, play(cards[5][1]))
  assert.ok(shot.hands[0].includes(46))
  assert.equal(shot.top.winPoint, undefined)
  assert.equal(shot.phase, 'rally')
  assert.deepEqual(shot.pile, [5])
  g.hands = [g.hands[1], [5, 46, 47, 51, 14, 15, 12]]
  g.turn = 1
  const move = computer(g)
  assert.deepEqual(move, play(cards[5][1], 46))
  assert.deepEqual(step(g, move).scores, [0, 1])
})

test('Le complément de main respecte les cartes en surplus après un coup gagnant', () => {
  for (const n of [7, 8, 9, 10]) {
    const g = sliceDeal(false)
    g.hands[0].push(...g.deck.splice(0, n - 7))
    const after = step(g, play(cards[5][1], 46))
    assert.equal(after.hands[0].length, Math.max(7, n - 2))
    assert.equal(g.deck.length - after.deck.length, Math.max(0, 9 - n))
    assert.deepEqual(step(after, { type: 'next' }).hands, after.hands)
  }
})

test('Quatre Spin, un par trajectoire au filet, refusent le mi-court que les cinq contre-amortis acceptent', () => {
  const faces = Object.values(cards).flat()
  const of = (move: string) => faces.filter((f) => f.move === move)
  const path = (f: Face) => f.from + ' ' + f.to
  assert.deepEqual(of('spin').map((f) => f.id), [7, 25, 32, 43])
  assert.deepEqual(of('netDrop').map((f) => f.id), [8, 13, 19, 22, 45])
  assert.equal(new Set(of('spin').map(path)).size, 4)
  assert.deepEqual(new Set(of('netDrop').map(path)), new Set(of('spin').map(path)))
  assert.equal(shotName('spin'), 'Spin')
  assert.equal(shotName('spin', 'shortLeft', 46), 'Spin gagnant')
  const near = (move: string) => of(move).filter((f) => f.from!.startsWith('short'))
  for (const top of [...of('spin'), ...of('netDrop')]) {
    for (const face of near('drive')) assert.equal(legal(top, face), top.move === 'netDrop' && face.from === top.to)
    for (const move of ['spin', 'netDrop', 'lift', 'rush'])
      for (const face of near(move)) assert.equal(legal(top, face), face.from === top.to)
  }
  // A spin answers exactly the strokes that a net drop answers.
  for (const top of faces.filter((f) => f.to))
    for (const face of of('spin')) assert.equal(legal(top, face), legal(top, { ...face, move: 'netDrop' }))
})

test('les pages imprimées présentent chaque carte une fois, dans le bon ordre', () => {
  assert.deepEqual(
    [...printOrder].sort((a, b) => a - b),
    Array.from({ length: 53 }, (_, i) => i + 1),
  )
  assert.deepEqual(printOrder.slice(0, 4), [1, 2, 3, 4])
  assert.deepEqual(
    printOrder.flatMap((id, i) => (cards[id].length === 1 ? [[i + 1, cards[id][0].move]] : [])),
    [
      [7, 'winPoint'],
      [15, 'calledOut'],
      [20, 'winPoint'],
      [43, 'challenge'],
      [44, 'calledOut'],
      [45, 'serveOut'],
      [46, 'winningSmash'],
      [53, 'joker'],
    ],
  )
  const title = (page: number) => cards[printOrder[page - 1]].map((f) => shotName(f.move, f.from))
  assert.deepEqual(title(10), ['Contre-amorti', 'Bloc'])
  assert.deepEqual(title(19), ['Lob', 'Amorti'])
  assert.deepEqual(title(35), ['Mi-court', 'Lift'])
})

test('les six zones de chaque camp restent alignées quand on tourne la carte', () => {
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.00001)
  for (const z of Object.keys(zones) as Zone[]) {
    for (const side of [0, 1] as const) {
      const board = position(z, side),
        card = onCard(z, side)
      near(card.x, 100 * board.y)
      near(card.y, 140 * (1 - board.x))
      assert.equal(card.y > 70, side === 0)
      assert.equal(card.x < 50, side === 0 ? z.endsWith('Left') : z.endsWith('Right'))
    }
  }
  const a = onCard('midLeft', 0),
    b = onCard('longRight', 1)
  near(a.x, 25.5)
  near(a.y, 104.44)
  near(b.x, 25.5)
  near(b.y, 13.02)
  for (const id of printOrder.slice(0, 4)) {
    for (const f of cards[id]) {
      const start = onCard(f.from!, 0),
        end = onCard(f.to!, 1)
      assert.ok((start.x - 50) * (end.x - 50) < 0)
    }
  }
})
