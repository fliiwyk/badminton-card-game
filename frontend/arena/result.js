import { hasWon, isRuling, setCap } from '../src/game/engine'

// The scoreboard can lag behind the engine while a card is in the air.
// Always use the scores actually being shown, including in extra points.
export function matchPoint(scores, goal) {
  const [a, b] = scores
  if (hasWon(a, b, goal) || hasWon(b, a, goal)) return ''
  const left = hasWon(a + 1, b, goal)
  const right = hasWon(b + 1, a, goal)
  return left && right ? 'both' : left ? 'left' : right ? 'right' : ''
}

export function scoreState(scores, goal) {
  const side = matchPoint(scores, goal)
  if (!side && scores[0] === scores[1] && scores[0] >= goal - 1) return 'deuce'
  return side
}

// A set can reach its opening tie only once. Later ties retain the court
// lighting, but do not interrupt play again. One short of the cap, the next point wins.
export function startsMoneytime(scores, goal) {
  return scores[0] === goal - 1 && scores[1] === goal - 1 && goal < setCap(goal)
}

export function pointCaption(side, wins) {
  if (side === 'deuce') return 'Égalité'
  if (side === 'both') return 'Point décisif'
  if (!side) return ''
  return wins[side === 'left' ? 0 : 1] ? 'Volant de match' : 'Volant de set'
}

export function matchPointLabel(side, names, wins, goal) {
  if (!side) return ''
  if (side === 'deuce') return 'Égalité · Deux points d’écart pour gagner'
  if (side === 'both') return 'Point décisif · Le premier à ' + setCap(goal) + ' gagne'
  const name = names[side === 'left' ? 0 : 1]
  const who =
    name === 'Vous'
      ? 'vous'
      : name === 'Ordinateur'
        ? 'l’ordinateur'
        : /^Joueur [12]$/.test(name)
          ? 'le ' + name.toLowerCase()
          : name
  return pointCaption(side, wins) + ' pour ' + who
}

// Use the public log, never the hands. A service and a winning smash are
// strokes. A bonus is part of its stroke. Draws and rulings are not strokes.
export function matchStats(history) {
  const hits = [0, 0],
    winners = [0, 0],
    outs = [0, 0],
    smashes = [0, 0],
    faults = [0, 0]
  const points = []
  let length = 0,
    longest = 0,
    last
  for (const entry of history) {
    const { player, move } = entry
    if (move === 'draw') continue
    if (move === 'point') {
      if (last?.player === player) {
        // An IN gives the point to the other player, so only a won ruling counts.
        if (isRuling(last.move)) outs[player]++
        if (last.move === 'winningSmash' || last.move === 'smash') smashes[player]++
        // The receiving player plays Faute de service against the server.
        if (last.move === 'serveOut') faults[1 - player]++
        if (last.winPoint !== undefined || last.move === 'winningSmash') winners[player]++
      }
      points.push(player)
      longest = Math.max(longest, length)
      length = 0
      last = undefined
      continue
    }
    // A Let awards no point, but its strokes still count.
    if (move === 'let') {
      longest = Math.max(longest, length)
      length = 0
      last = undefined
      continue
    }
    if (entry.from || move === 'winningSmash') {
      hits[player]++
      length++
    }
    last = entry
  }
  return { hits, winners, outs, smashes, faults, points, longest }
}

// Only point entries carry the set number. The service and any intervening
// strokes belong to the same set as the point that closes that rally.
export function setStats(history) {
  const logs = []
  let start = 0
  history.forEach((entry, index) => {
    if (entry.move !== 'point') return
    const set = entry.set - 1
    logs[set] ??= []
    logs[set].push(...history.slice(start, index + 1))
    start = index + 1
  })
  return logs.map(matchStats)
}

// One monotonic timer per match. Opening a second panel, resizing the
// court or returning to the final score cannot add the same interval twice.
export function matchClock(initial = 0) {
  let elapsed = initial,
    start
  return {
    run(active, now = performance.now()) {
      if (active && start === undefined) start = now
      if (!active && start !== undefined) {
        elapsed += now - start
        start = undefined
      }
    },
    elapsed(now = performance.now()) {
      return elapsed + (start === undefined ? 0 : Math.max(0, now - start))
    },
    display() {
      const seconds = Math.floor(elapsed / 1000)
      const parts = [Math.floor(seconds / 60) % 60, seconds % 60]
      if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600))
      return parts.map((n) => String(n).padStart(2, '0')).join(':')
    },
  }
}
