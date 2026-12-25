import logo from './media/BadmintonCard.svg?raw'
import finish from './finish.svg?raw'
import trophy from './media/trophy.webp'
import { cards } from '../src/game/engine'
import { printOrder } from '../src/game/printed'
import { mountBoard } from '../gymnase/artwork'
import { decorateHome } from './home'

const $ = (id) => document.getElementById(id)
const group = (node, html) => {
  node.innerHTML = html
}
// Keep the coordinates, angles and inks supplied by the printed deck.
// Draw a light keyline below the ink so the two routes stay distinct in hand.
function outline(path, width, opacity) {
  const edge = path.cloneNode()
  edge.setAttribute('stroke', '#fff')
  edge.setAttribute('stroke-width', width)
  edge.setAttribute('opacity', opacity)
  path.before(edge)
}
function finishDiagram(diagram, court) {
  diagram.firstElementChild.setAttribute('fill', court ? 'url(#forest)' : 'url(#night)')
  const shuttles = [...diagram.querySelectorAll('.whiteBird')]
  for (const shuttle of shuttles) {
    shuttle.removeAttribute('class')
    shuttle.firstElementChild.setAttribute('href', '#nacre')
  }
  // Two neighbouring targets can be just 66 units apart. Allow 80 units
  // for the turned feathers and their gap, without moving either target.
  if (shuttles.length === 2) {
    const [a, b] = shuttles.map((g) => g.transform.baseVal.getItem(0).matrix)
    const span = Math.hypot(a.e - b.e, a.f - b.f)
    if (span < 80) {
      for (const g of shuttles) g.firstElementChild.setAttribute('transform', `scale(${span / 80})`)
    }
  }
  if (!court) return
  for (const route of diagram.querySelectorAll('path[stroke-linecap="round"][stroke-dasharray]')) {
    route.setAttribute('stroke-width', 8.3)
    route.setAttribute('stroke-dasharray', '8 14')
    outline(route, 11, 0.58)
  }
  for (const pawn of diagram.querySelectorAll('circle')) {
    outline(pawn.previousElementSibling, 13, 0.8)
    pawn.setAttribute('r', 15)
    pawn.setAttribute('stroke', '#fff')
    pawn.setAttribute('stroke-width', 3.5)
    pawn.insertAdjacentHTML(
      'afterend',
      '<rect x="-10" y="-10" width="20" height="10" rx="5" fill="#fff" opacity=".19"/>',
    )
  }
}
function finishCard(id) {
  // Retain every original red/blue route, its starting pawn and end shuttle.
  const node = $('face-' + id)
  const caption = node.querySelector('text')
  const diagram = node.querySelector('g[transform="translate(31 77)"]')
  const type = cards[id][0].move
  const rim = id < 5 ? 'red' : 'amethyst'
  const title = caption.textContent
  const size = Math.min(48, Math.floor(640 / title.length))
  const smash = type === 'smash' && title === 'SMASH'
  const joker = type === 'joker'
  const style = joker ? 'night' : rim

  if (type === 'winPoint') {
    group(
      diagram,
      `<rect width="298" height="412" rx="6" fill="#21123f"/>
       <path d="M0 6Q0 0 6 0H292Q298 0 298 6V137L186 199H112L0 137Z" fill="url(#night)"/>
       <path d="M0 109L112 171H186L298 109V137L186 199H112L0 137Z" fill="#7651c6" opacity=".27"/>
       <path d="M0 137L112 199H186L298 137" fill="none" stroke="url(#foil)" stroke-width="2" opacity=".6"/>
       <image x="19" y="12" width="260" height="234" href="${trophy}"/>
       <g font-family="Barlow" font-size="70" font-style="italic" font-weight="900" text-anchor="middle">
         <text x="149" y="311" fill="url(#bc-silver)">POINT</text>
         <text x="149" y="375" fill="url(#award)">GAGNANT</text>
       </g>`,
    )
  } else finishDiagram(diagram, Boolean(cards[id][0].from) || joker)
  const shine = '<rect width="360" height="514" rx="20" fill="url(#varnish)" opacity=".37"/>'
  group(
    node,
    `<rect y="6" width="360" height="514" rx="20" fill="#716492"/>
   <rect y="4" width="360" height="514" rx="20" fill="#392754"/>
   <rect y="2.5" width="360" height="514" rx="20" fill="url(#foilLine)"/>
   <rect width="360" height="514" rx="20" fill="url(#${style})"/>
   <rect x="3" y="3" width="354" height="508" rx="18" stroke="url(#foilLine)" stroke-width="4" stroke-opacity=".95" fill="none"/>
   <path d="M11 45V28Q11 11 28 11H110M350 468V488Q350 505 331 505H249" fill="none" stroke="#fff" stroke-opacity=".52" stroke-width="2"/>
   ${smash ? '<path d="M47 22H72L63 37H79L47 67L53 47H36Z" fill="url(#award)"/>' : ''}
   <g font-family="Barlow" font-size="${smash ? 55 : size}" font-weight="900" font-style="italic" text-anchor="middle" letter-spacing=".8">
     <text x="180" y="62" fill="#1b093e" opacity=".72" aria-hidden="true">${title}</text>
     <text x="180" y="59" fill="${joker ? 'url(#award)' : 'url(#bc-silver)'}">${title}</text>
   </g>
   <rect x="22" y="69" width="316" height="428" rx="9" stroke="url(#foil)" stroke-width="2.8" fill="#170f32"/>
   ${diagram.outerHTML}
   ${shine}`,
  )
}
export function mount() {
  mountBoard($('root'))
  decorateHome()
  const board = $('board')
  const brand = new DOMParser().parseFromString(logo, 'image/svg+xml')
  board.prepend(document.importNode(brand.querySelector('defs'), true))
  document.querySelector('#home h1 svg').append(document.importNode(brand.getElementById('bc-logo'), true))
  board.insertAdjacentHTML('afterbegin', finish)
  printOrder.forEach(finishCard)
  group($('backClub'), '<use href="#newBack"/>')
  group($('cardBack'), '<use href="#newBack"/>')
  group(
    $('crease'),
    '<rect x="-104" y="-150" width="208" height="300" rx="13" fill="url(#foilLine)" stroke="#372856" stroke-width="2"/>',
  )
  group(
    $('mark'),
    '<use href="#bc-top" transform="translate(18 -14) skewX(-11) scale(.216 .264)" fill="url(#bc-silver)"/><use href="#bc-card" transform="translate(177 -44) skewX(-11) scale(.133 .213)" fill="url(#bc-violet)"/><use href="#bc-crest" transform="translate(-13 0) scale(.29)"/>',
  )
  group(
    $('headerBand'),
    '<path d="M-750 -450H2350V77H-750Z" fill="#130f20"/><path d="M-750 77H2350" stroke="#413250" stroke-width="2"/>',
  )
  group(
    $('mat'),
    '<path d="M-750 652H2350V2700H-750Z" fill="#130f20"/><path d="M-750 652H2350" stroke="#413250" stroke-width="2"/>',
  )
  group(
    $('score'),
    `<g font-family="Outfit" font-variant-numeric="tabular-nums">
      <g font-size="17" font-weight="650" fill="#ddd5eb">
        <text id="setsLabel" x="70" y="18">SETS</text>
        <text x="141" y="18"><tspan id="goal">5</tspan><tspan> PTS</tspan></text>
      </g>
      ${[0, 1]
        .map(
          (i) => `<g transform="translate(0 ${25 + 53 * i})">
        <path d="M-168 0H105V51H-168Q-176 51 -176 43V8Q-176 0 -168 0" fill="#f3f1fa"/>
        <path d="M-168 0H-163V51H-168Q-176 51 -176 43V8Q-176 0 -168 0" fill="${i ? '#ff994a' : '#9d6af2'}"/>
        <text id="name${i}" x="-147" y="35" text-anchor="start" font-size="27" font-weight="680" fill="#19132b"/>
        <g class="setTotal">
          <path d="M43 0H105V51H43Z" fill="#373049"/>
          <text id="sets${i}" x="73" y="36" font-size="30" font-weight="600" fill="#efe9ff"/>
        </g>
        <path d="M105 0H168Q176 0 176 8V43Q176 51 168 51H105Z" fill="#7345c4"/>
        <text id="score${i}" x="140" y="39" font-size="39" font-weight="790" fill="#fff">0</text>
      </g>`,
        )
        .join('')}
    </g>`,
  )
  const floor = $('surface').querySelector('[clip-path]')
  group(
    floor,
    `<rect x="-500" y="75" width="2600" height="580" fill="url(#timber)"/>
     <rect x="-500" y="75" width="2600" height="580" fill="url(#floor)"/>
     <rect class="matchShade" x="-500" y="75" width="2600" height="580" fill="#080515" fill-opacity=".64"/>`,
  )
  const court = $('courtBounds').parentElement
  group(
    court,
    `<rect x="-565" y="-238" width="1130" height="502" rx="10" fill="#00141e" opacity=".65"/>
   <rect id="courtBounds" x="-564" y="-241" width="1128" height="496" rx="8" fill="#054642" stroke="#368579" stroke-width="2"/>
   <rect x="-561" y="-238" width="1122" height="490" rx="6" fill="url(#courtLight)"/>
   <rect x="-539" y="-219" width="1078" height="452" fill="url(#lines)"/>
   <rect x="-560" y="-238" width="1120" height="490" rx="6" fill="url(#flood)"/>
   <rect x="-560" y="-238" width="1120" height="490" fill="url(#weave)" opacity=".57"/>
   <rect class="matchShade" x="-564" y="-241" width="1128" height="496" rx="8" fill="url(#matchLight)"/>
   <g class="endLights">
     <use href="#endLight" x="-567" y="7" color="#bd8aff"/>
     <use href="#endLight" transform="translate(567 7) scale(-1 1)" color="#ff9d55"/>
   </g>`,
  )
  court.nextElementSibling.firstElementChild.setAttribute('stroke', '#def9e9')
  court.nextElementSibling.firstElementChild.setAttribute('stroke-width', 4.4)
  $('post').children[2].setAttribute('fill', '#86d1ce')
  $('post').children[0].setAttribute('fill', '#01191b')
}
