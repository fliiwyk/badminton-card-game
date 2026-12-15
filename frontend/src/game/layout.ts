import type { Side, Zone } from './engine'

// Coordinates are normalized to the singles court seen by the receiver.
// Left and right always belong to the player standing on that half.
export function position(zone: Zone, side: Side) {
  const x = zone.startsWith('short') ? 0.415 : zone.startsWith('mid') ? 0.254 : 0.093
  const y = zone.endsWith('Left') ? 0.255 : 0.745
  return side === 0 ? { x, y } : { x: 1 - x, y: 1 - y }
}
// On the printed card the player is at the bottom, on the landscape board at the left.
export function onCard(zone: Zone, side: Side) {
  const { x, y } = position(zone, side)
  return { x: y * 100, y: (1 - x) * 140 }
}
export const routeColor = (zone?: Zone) => (zone?.endsWith('Left') ? '#1262f5' : '#f83536')
