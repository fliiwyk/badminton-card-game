// Display coordinates of the five stops in this edition of the game.
export const stops = [
  {
    slug: 'pamiers',
    city: 'Pamiers',
    area: 'Ariège · France',
    lat: 43.116,
    lon: 1.611,
    angle: 17,
    elevation: 28,
  },
  {
    slug: 'toulouse',
    city: 'Toulouse',
    area: 'Occitanie · France',
    lat: 43.604,
    lon: 1.444,
    angle: -14,
    elevation: 28,
  },
  {
    slug: 'paris',
    city: 'Paris',
    area: 'Île-de-France · France',
    lat: 48.857,
    lon: 2.352,
    angle: 19,
    elevation: 43,
  },
  {
    slug: 'kuala-lumpur',
    city: 'Kuala Lumpur',
    area: 'Malaisie',
    lat: 3.14,
    lon: 101.69,
    angle: 103,
    elevation: 16,
  },
  { slug: 'tokyo', city: 'Tokyo', area: 'Japon', lat: 35.68, lon: 139.69, angle: 128, elevation: 24 },
]
export const rad = Math.PI / 180
export function direction(lon, lat) {
  const c = Math.cos(lat * rad)
  return [c * Math.sin(lon * rad), Math.sin(lat * rad), c * Math.cos(lon * rad)]
}
export const closerAngle = (from, to) => from + ((((to - from) % 360) + 540) % 360) - 180

export const townIndex = (hash) => stops.findIndex(({ slug }) => hash === '#' + slug)
