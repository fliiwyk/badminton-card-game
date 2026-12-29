import board from './board.html?raw'
import hall from './hall.svg?raw'
import desk from './desk.svg?raw'
import header from './header.svg?raw'
import grain from './grain.png'
import bird from '../src/assets/render/bird.webp'
import { cards } from '../src/game/engine'
import { shotName } from '../src/game/labels'
import { onCard } from '../src/game/layout'
import { printOrder } from '../src/game/printed'
let seed = 121419
const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const wood = repeat(27, (r) => {
  let out = '',
    x = -892 + Math.round(random() * 306),
    y = 75 + r * 22
  while (x < 2100) {
    const w = 216 + Math.round(random() * 163)
    out +=
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="22" fill="' +
      ['#d39e67', '#deae73', '#dfb277', '#d49e67', '#d5a26c', '#e0ad71'][Math.floor(random() * 6)] +
      '" stroke="#b2855d" stroke-opacity=".62" stroke-width="1"/>'
    out +=
      '<path d="M' +
      (x + 20) +
      ' ' +
      (y + 7) +
      'q' +
      w * 0.2 +
      ' -3 ' +
      w * 0.65 +
      ' 1l-' +
      w * 0.21 +
      ' -.3" fill="none" stroke="#885235" stroke-opacity=".19"/>'
    x += w
  }
  return out
})
const score = [0, 0]
  .map(
    (n, i) =>
      '<g transform="translate(' +
      (i ? 63 : -63) +
      ' 67)"><rect x="-37" y="-42" width="74" height="92" rx="8" fill="#10232a"/><rect x="-35" y="-42" width="70" height="87" rx="7" fill="#f3e7c7"/><path d="M-35 2h70v37q0 6 -6 6h-58q-6 0 -6 -6Z" fill="#e1d7bc"/><text id="score' +
      i +
      '" y="28" font-size="80" font-weight="800" fill="#142f3a">' +
      n +
      '</text><path d="M-35 2H35" stroke="#685f4a" opacity=".6" stroke-width="1.8"/><path d="M-18 -47v12M18 -47v12" stroke="#102231" stroke-width="8" stroke-linecap="round"/><path d="M-19 -47v10M17 -47v10" stroke="#a9b5a7" stroke-width="3" stroke-linecap="round"/></g>',
  )
  .join('')
const mapPoint = (zone, side) => {
  const point = onCard(zone, side)
  return [point.x * 2.98, point.y * 2.94]
}
function printed(pair) {
  const routes = pair.map(({ from, to }) => {
    const [x, y] = mapPoint(from, 0),
      [tx, ty] = mapPoint(to, 1)
    const ink = from.endsWith('Left') ? '#113faa' : '#c73335'
    const rot = (Math.atan2(tx - x, y - ty) * 180) / Math.PI
    return {
      path:
        '<path d="M' +
        x +
        ' ' +
        y +
        'L' +
        tx +
        ' ' +
        ty +
        '" fill="none" stroke="' +
        ink +
        '" stroke-dasharray="8 12" stroke-linecap="round" stroke-width="7.5"/>',
      ends:
        '<g transform="translate(' +
        x +
        ' ' +
        y +
        ') rotate(' +
        rot +
        ')"><path d="M-25 -14Q-27 21 0 21Q27 21 25 -14" fill="none" stroke="' +
        ink +
        '" stroke-width="9" stroke-linecap="round"/><circle r="16" stroke="#f6f1d8" stroke-width="3" fill="' +
        ink +
        '"/></g><g transform="translate(' +
        tx +
        ' ' +
        ty +
        ') rotate(' +
        rot +
        ')" class="whiteBird"><use href="#birdPrint"/></g>',
    }
  })
  return (
    '<rect width="298" height="412" rx="3" fill="#66b67d"/><path d="M0 0H298V412H0ZM23 0V412M275 0V412M0 24H298M0 388H298M149 0V144M149 268V412M0 144H298M0 268H298" stroke="#fffde8" stroke-width="4" fill="none"/><path d="M0 206H298" stroke="#f8f6dd" stroke-dasharray="9 6" stroke-width="5"/><path d="M-3 197V215M301 197V215" stroke-width="7" stroke="#263641"/>' +
    routes.map((r) => r.path).join('') +
    routes.map((r) => r.ends).join('')
  )
}
const jokerRoutes = ['shortLeft', 'midLeft', 'longLeft', 'shortRight', 'midRight', 'longRight'].map(
  (from) => ({ from, to: from.endsWith('Left') ? 'midRight' : 'midLeft' }),
)
export const nameOf = (f) => shotName(f.move, f.from, f.winPoint)
export const cardName = (id) => [...new Set(cards[id].map(nameOf))].join(' / ')
function special(move) {
  const label = { winPoint: 'POINT', winningSmash: 'SMASH', calledOut: 'OUT !', challenge: 'IN / OUT', serveOut: 'FAUTE' }[
    move
  ]
  const sub = {
    winPoint: 'GAGNANT',
    winningSmash: 'GAGNANT',
    calledOut: 'CHALLENGE',
    challenge: 'CHALLENGE',
    serveOut: 'DE SERVICE',
  }[move]
  // The net bends around the cork, unlike the painted line on Challenge OUT.
  const net = `<g transform="translate(152 55) skewY(-15)">
    <path d="M0 0H120V158H0Z" fill="#12172c"/>
    <g fill="none" stroke="#9e9bd7" stroke-width="3">
      ${repeat(7, (i) => `<path d="M${i * 19} 0q${(7 - i) * 5} 65 0 157"/>`)}
      ${repeat(8, (i) => `<path d="M0 ${i * 19}h120"/>`)}
    </g>
    <path d="M-4 0H123" stroke="#f8f6ff" stroke-width="14"/>
  </g><g class="whiteBird" transform="translate(109 114) rotate(77) scale(2.03)"><use href="#birdPrint"/></g>`
  // The shuttle lies across the line, between the good side and the outside.
  const disputed = `<path d="M0 0H298V68L0 184Z" fill="#a33a4c"/><circle cx="149" cy="126" r="67" fill="#10232a" fill-opacity=".24"/>
    <path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="149" cy="126" r="67" fill="none" stroke="#ffda82" stroke-width="7" stroke-dasharray="26 15"/>
    <circle cx="136" cy="131" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 111) rotate(-118) scale(1.6)"><use href="#birdPrint"/></g>`
  const motif =
    move === 'winPoint'
      ? '<path fill="none" stroke="#f8d182" stroke-width="14" d="M92 57H55Q48 134 133 136M206 57H243Q251 134 165 136"/><path fill="#f3bf52" d="M86 34H212Q210 144 160 148V177H191V192H107V177H139V148Q87 142 86 34Z"/><path d="M104 47H117Q116 111 139 133Q106 119 104 47" fill="#fff1be"/>'
      : move === 'winningSmash'
        ? '<path d="M18 45L207 119L139 123L177 156Z" fill="#e05236"/><g transform="translate(193 139) rotate(126) scale(2.5)" class="whiteBird"><use href="#birdPrint"/></g>'
        : move === 'serveOut'
          ? net
          : move === 'challenge'
            ? disputed
            : '<path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="127" cy="93" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 79) rotate(-118) scale(1.86)"><use href="#birdPrint"/></g>'
  return (
    '<rect width="298" height="412" rx="4" fill="#41876f"/>' +
    motif +
    '<g font-family="Barlow" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(-6 149 274)"><text x="149" y="280" font-size="' +
    (label.length > 6 ? 68 : 80) +
    '" fill="#fff4d8">' +
    label +
    '</text><text x="149" y="341" font-size="56" fill="#ffda82">' +
    sub +
    '</text></g>'
  )
}
function faceSvg(id) {
  const pair = cards[id],
    f = pair[0],
    smash = pair.every((x) => x.move === 'smash')
  const caption = f.from ? cardName(id).toUpperCase() : f.move === 'joker' ? 'JOKER' : 'SPÉCIALE'
  const diagram = f.from ? printed(pair) : f.move === 'joker' ? printed(jokerRoutes) : special(f.move)
  const rim = id <= 4 ? '#b5463c' : '#795087'
  const size = smash ? 61 : Math.min(51, Math.floor(583 / caption.length))
  const bolt = '<path d="M37 24H70L62 36H79L47 60L52 44H35L44 33H31Z" fill="#ffcc72"/>'
  return (
    '<g id="face-' +
    id +
    '"><rect y="6" width="360" height="514" rx="15" fill="#a58f73"/><rect width="360" height="514" rx="15" fill="' +
    rim +
    '"/><rect x="5" y="5" width="350" height="504" rx="11" fill="none" stroke="#f1cbbd" stroke-opacity=".44" stroke-width="2.5"/>' +
    (smash ? bolt : '') +
    '<text x="180" y="' +
    (39 + size * 0.33) +
    '" font-family="Barlow" font-size="' +
    size +
    '" font-weight="' +
    (smash ? 900 : 800) +
    '" font-style="' +
    (smash ? 'italic' : 'normal') +
    '" text-anchor="middle" fill="' +
    (f.from ? '#fff3d4' : '#ffdc8d') +
    '">' +
    caption +
    '</text>' +
    '<g transform="translate(31 77)">' +
    diagram +
    '</g><rect width="360" height="514" rx="15" fill="url(#paper)" opacity=".07"/></g>'
  )
}
export function mountBoard(root) {
  const paper =
    '<pattern id="paper" patternUnits="userSpaceOnUse" width="192" height="192"><image href="' +
    grain +
    '" width="192" height="192"/></pattern><image id="birdPrint" x="-35" y="-35" width="70" height="70" href="' +
    bird +
    '"/>'
  const parts = {
    paper,
    faces: printOrder.map(faceSvg).join(''),
    hall: hall.replace('@@PLANKS@@', wood),
    desk,
    head: header.replace('@@SCORES@@', score),
  }
  root.innerHTML = board.replace(/@@(\w+)@@/g, (_, name) => parts[name])
}
