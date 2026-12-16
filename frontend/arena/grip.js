const mix = (a, b, t) => a + (b - a) * t
function smooth(t) {
  t = Math.max(0, Math.min(1, t))
  return t * t * (3 - 2 * t)
}

// Displacement is in board units. Keep the point under the cursor fixed
// as the sheet leaves its slot. Bring the face above a fingertip gradually.
export function carry(start, dx, dy, touch, flat) {
  const lift = smooth(Math.hypot(dx, dy) / (180 * start.scale))
  const bank = Math.tanh(dx / (500 * start.scale))
  const tilt = flat ? 0 : lift
  return {
    pose: {
      x: start.x + dx,
      y: start.y + dy - (touch ? 148 * lift : 14 * tilt) * start.scale,
      scale: start.scale,
      angle: mix(start.angle, -2.5 * bank, tilt),
      pitch: -9 * tilt,
      yaw: 12 * bank * tilt,
    },
    lift: tilt,
  }
}

export function returnFrame(start, end, lift, t) {
  const u = smooth(t)
  const arch = 4 * u * (1 - u) * lift
  const side = Math.tanh((end.x - start.x) / 300)
  return {
    pose: {
      x: mix(start.x, end.x, u),
      y: mix(start.y, end.y, u) - 36 * arch,
      scale: mix(start.scale, end.scale, u),
      angle: mix(start.angle, end.angle, u) + 4 * arch * side,
      pitch: start.pitch * (1 - u) + 6 * arch,
      yaw: start.yaw * (1 - u) - 14 * arch * side,
    },
    lift: lift * (1 - u),
  }
}

// A short ripple along each row, without a second bounce on arrival.
export function handPose(from, to, t, index, count) {
  const acrossRows = Math.abs(to.y - from.y) > 160 * from.scale
  const delay = acrossRows ? 0 : 0.16 * index / Math.max(1, count - 1)
  const u = smooth((t - delay) / (1 - delay))
  const bank = 4 * u * (1 - u) * Math.tanh((to.x - from.x) / 160)
  return {
    x: mix(from.x, to.x, u),
    y: mix(from.y, to.y, u) - 9 * Math.abs(bank),
    scale: mix(from.scale, to.scale, u),
    angle: mix(from.angle, to.angle, u) + 1.65 * bank,
  }
}
