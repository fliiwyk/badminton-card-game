// Display coordinates of the five stops in this edition of the game.
export const stops = [
  { city: 'Pamiers', area: 'Ariège · France', lat: 43.116, lon: 1.611, angle: 17, elevation: 28 },
  { city: 'Toulouse', area: 'Occitanie · France', lat: 43.604, lon: 1.444, angle: -14, elevation: 28 },
  { city: 'Paris', area: 'Île-de-France · France', lat: 48.857, lon: 2.352, angle: 19, elevation: 43 },
  { city: 'Kuala Lumpur', area: 'Malaisie', lat: 3.14, lon: 101.69, angle: 103, elevation: 16 },
  { city: 'Tokyo', area: 'Japon', lat: 35.68, lon: 139.69, angle: 128, elevation: 24 },
]
export const rad = Math.PI / 180
export function direction(lon, lat) {
  const c = Math.cos(lat * rad)
  return [c * Math.sin(lon * rad), Math.sin(lat * rad), c * Math.cos(lon * rad)]
}
export const closerAngle = (from, to) => from + ((((to - from) % 360) + 540) % 360) - 180
