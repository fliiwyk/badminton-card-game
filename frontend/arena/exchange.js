import { cards, options, winningOptions, winPointInHand } from '../src/game/engine'

// Selecting Point gagnant first already expresses the intent to use it.
// Otherwise bind the optional bonus to a legal technique, never to a special.
export function reviewChoices(game, id) {
  const isBonus = cards[id][0].move === 'winPoint'
  const faces = isBonus ? winningOptions(game) : options(game, id)
  const bonus = !isBonus && faces[0]?.from ? winPointInHand(game) : undefined
  return { faces, isBonus, bonus }
}

// A single legal face still needs a decision if a bonus can be attached.
// Special cards have no starting zone and always keep their confirmation.
export function directShot(game, id, quick) {
  if (!quick || winPointInHand(game) !== undefined) return
  const choices = options(game, id)
  if (choices.length === 1 && choices[0].from) return choices[0]
}

export function isThirdDraw(before, action) {
  return action.type === 'draw' && before.draws === 2
}

function ease(t) {
  const x = Math.max(0, Math.min(1, t))
  return x * x * (3 - 2 * x)
}

// Keep the travel to and from the court quick. Spend the extra time on
// the turn itself (600–1500 ms) and hold the face still for another 320 ms.
export const lastDrawMs = 2160
export function lastDrawFrame(start, end, center, t, hidden) {
  const ms = t * lastDrawMs
  const lift = hidden ? ease(t / 0.34) : ease(ms / 420)
  const land = hidden ? ease((t - 0.61) / 0.39) : ease((ms - 1820) / (lastDrawMs - 1820))
  const turn = Math.max(0, Math.min(1, (ms - 600) / 900))
  const blend = (from, mid, to) => from * (1 - lift) + mid * (lift - land) + to * land
  const float = Math.sin(Math.PI * t)
  return {
    pose: {
      x: blend(start.x, center.x, end.x),
      y: blend(start.y, center.y, end.y) - 16 * float,
      angle: blend(start.angle, -3 + 3 * ease((t - 0.32) / 0.36), end.angle),
      scale: blend(start.scale, 0.62, end.scale) * (1 + 0.06 * float),
    },
    lift: lift - land,
    // The projected width already eases at both ends. Slow the rotation
    // slightly edge-on, just before the player sees the face.
    flip: hidden ? 0 : turn + 0.04 * Math.sin(2 * Math.PI * turn),
  }
}
