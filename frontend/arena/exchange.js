import { options, winPointInHand } from '../src/game/engine'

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

// The back hangs over the court before turning. The hand remains private
// for the opponent, whose card goes straight from the hold to the fan.
export function lastDrawFrame(start, end, center, t, hidden) {
  const lift = ease(t / 0.34)
  const leave = hidden ? 0.61 : 0.73
  const land = ease((t - leave) / (1 - leave))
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
    flip: hidden ? 0 : ease((t - 0.44) / 0.2),
  }
}
