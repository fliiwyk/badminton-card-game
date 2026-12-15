import logo from './media/BadmintonCard.svg?raw'
import finish from './finish.svg?raw'
import cup from '../src/assets/render/cup.webp'
import { cards } from '../src/game/engine'
import { printOrder } from '../src/game/printed'
import { mountBoard } from '../gymnase/artwork'
import { decorateHome } from './home'

const $ = (id) => document.getElementById(id)
const group = (node, html) => {
  node.innerHTML = html
}
function finishCard(id) {
  // Retain every original red/blue route, its starting pawn and end shuttle.
  const node = $('face-' + id)
  const caption = node.querySelector('text')
  const diagram = node.querySelector('g[transform="translate(31 77)"]')
  const type = cards[id][0].move
  const rim = id < 5 ? 'red' : 'purple'
  const title = caption.textContent
  const size = Math.min(48, Math.floor(640 / title.length))
  const smash = type === 'smash' && title === 'SMASH'
  const joker = type === 'joker'
  const style = joker ? 'night' : rim
  const color = id < 5 ? '#ffbbb0' : joker ? '#ebdfff' : '#d4c2ff'
  if (type === 'winPoint') {
    group(
      diagram,
      '<rect width="298" height="412" rx="6" fill="url(#night)"/><image x="-1" y="-11" width="300" height="300" href="' +
        cup +
        '"/><text x="149" y="302" font-family="Barlow" font-size="68" font-style="italic" font-weight="900" text-anchor="middle" fill="url(#bc-silver)">POINT<tspan x="149" y="363" fill="url(#award)">GAGNANT</tspan></text>',
    )
  } else
    diagram.firstElementChild.setAttribute('fill', cards[id][0].from || joker ? 'url(#paint)' : 'url(#night)')
  const shine = '<rect width="360" height="514" rx="20" fill="url(#varnish)" opacity=".37"/>'
  group(
    node,
    `<rect y="6" width="360" height="514" rx="20" fill="#24354b"/>
   <rect y="3" width="360" height="514" rx="20" fill="#a2afc6"/>
   <rect width="360" height="514" rx="20" fill="url(#${style})"/>
   <rect x="3" y="3" width="354" height="508" rx="18" stroke="${color}" stroke-width="3" stroke-opacity=".95" fill="none"/>
   <path d="M16 53V25Q16 14 29 14H325" fill="none" stroke="#fff" stroke-opacity=".37" stroke-width="2.4"/>
   ${smash ? '<path d="M47 22H72L63 37H79L47 67L53 47H36Z" fill="url(#award)"/>' : ''}
   <text x="180" y="59" font-family="Barlow" font-size="${smash ? 55 : size}" font-weight="900" font-style="italic" text-anchor="middle" fill="${joker ? 'url(#award)' : '#fff'}" letter-spacing=".8">${title}</text>
   <rect x="22" y="69" width="316" height="428" rx="9" stroke="${color}" stroke-width="2" fill="#10203d" opacity=".7"/>
   ${diagram.outerHTML}
   ${shine}`,
  )
}
export function mount() {
  mountBoard($('root'))
  decorateHome()
  const board = $('board')
  const symbols = new DOMParser().parseFromString(logo, 'image/svg+xml').querySelector('defs')
  board.prepend(document.importNode(symbols, true))
  board.insertAdjacentHTML('afterbegin', finish)
  printOrder.forEach(finishCard)
  group($('backClub'), '<use href="#newBack"/>')
  group($('cardBack'), '<use href="#newBack"/>')
  group(
    $('crease'),
    '<rect x="-104" y="-150" width="208" height="300" rx="13" fill="#93b9bd" stroke="#203745" stroke-width="2.4"/>',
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
    `<rect x="-209" y="1" width="418" height="130" rx="16" fill="url(#glass)" stroke="#504064" stroke-width="2"/>
    <g font-family="Outfit" font-variant-numeric="tabular-nums" font-weight="600" fill="#bcb3d3" font-size="18">
      <path d="M-193 36H192M-193 82H192M138 12V120" stroke="#67577c" opacity=".65" />
      <text id="scoreFormat" x="-189" y="26" text-anchor="start"><tspan id="goal">7</tspan><tspan> PTS</tspan></text>
      <text id="matchCaption" x="-189" text-anchor="start" y="26" font-family="Barlow" font-size="22" font-weight="800" fill="var(--flag)"/>
      <g text-anchor="start" font-size="26">
        <text id="name0" x="-189" y="69" fill="#d5bcff">Vous</text>
        <text id="name1" x="-189" y="115" fill="#ffbb78">Ordinateur</text>
      </g>
      <g id="setColumns">
        ${[0, 1, 2]
          .map(
            (i) => `<g id="setColumn${i}" transform="translate(${-18 + i * 61} 0)">
          <text y="26">S${i + 1}</text>
          <g font-size="27"><text id="past${i}a" y="69"></text><text id="past${i}b" y="115"></text></g>
        </g>`,
          )
          .join('')}
        <text x="173" y="26">SETS</text>
        <g fill="#ece6ff" font-size="29"><text id="sets0" x="173" y="69"/><text id="sets1" x="173" y="115"/></g>
      </g>
      <g id="liveSet" fill="#fff" font-weight="750">
        <rect x="-28" y="5" width="56" height="121" rx="9" fill="#c3a3ff" opacity=".16"/>
        <text id="liveLabel" y="26"/>
        <g font-size="36"><text id="score0" y="71">0</text><text id="score1" y="117">0</text></g>
      </g>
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
   <rect class="matchShade" x="-564" y="-241" width="1128" height="496" rx="8" fill="url(#matchLight)"/>`,
  )
  court.nextElementSibling.firstElementChild.setAttribute('stroke', '#def9e9')
  court.nextElementSibling.firstElementChild.setAttribute('stroke-width', 4.4)
  $('post').children[2].setAttribute('fill', '#86d1ce')
  $('post').children[0].setAttribute('fill', '#01191b')
}
