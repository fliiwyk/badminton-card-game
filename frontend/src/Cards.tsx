import { type CSSProperties } from 'react'
import { cards, isRuling, type Face, type Zone } from './game/engine'
import { label, shotName } from './game/labels'
import { onCard, routeColor } from './game/layout'
import logo from './assets/badmintoncard.svg'
import bird from './assets/render/bird.webp'
import cup from './assets/render/cup.webp'
import smash from './assets/render/smash.webp'

export function Logo() {
  return <img className="logo" src={logo} alt="BadmintonCard" draggable={false} />
}
export function Back() {
  return (
    <div className="back" aria-hidden>
      <div className="backTrim" />
      <div className="seal">
        <Logo />
      </div>
      <span className="gleam">✦</span>
      <span className="gleam">✦</span>
    </div>
  )
}
type Path = { from: Zone; to: Zone }
function Route({
  from,
  to,
  muted,
  drawTarget = true,
}: {
  from: Zone
  to: Zone
  muted: boolean
  drawTarget?: boolean
}) {
  const a = onCard(from, 0),
    b = onCard(to, 1)
  const angle = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI
  const color = routeColor(from)
  return (
    <g opacity={muted ? 0.46 : 1} className="route">
      <g strokeLinecap="round" strokeDasharray="3.3 4.4" fill="none">
        <path d={'M' + a.x + ' ' + a.y + ' L' + b.x + ' ' + b.y} stroke="#ffffffb0" strokeWidth="3.7" />
        <path
          d={'M' + a.x + ' ' + a.y + ' L' + b.x + ' ' + b.y}
          stroke={from.endsWith('Left') ? '#123bbe' : '#e51e34'}
          strokeWidth="2.6"
        />
      </g>
      <g transform={'translate(' + a.x + ' ' + a.y + ') rotate(' + angle + ')'} strokeLinejoin="round">
        <path
          d="M-9-5Q-10 8 0 8Q10 8 9-5"
          fill="none"
          stroke="#fff"
          strokeWidth="5.9"
          strokeLinecap="round"
        />
        <path
          d="M-9-5Q-10 8 0 8Q10 8 9-5"
          fill="none"
          stroke={color}
          strokeWidth="3.9"
          strokeLinecap="round"
        />
        <circle r="5.9" fill={color} stroke="#fff" strokeWidth="1.3" />
        <ellipse cx="-1.7" cy="-2" rx="2.2" ry="1.4" fill="#ffffff85" />
      </g>
      {drawTarget && (
        <g transform={'translate(' + b.x + ' ' + b.y + ') rotate(' + angle + ')'}>
          <image href={bird} x="-11.7" y="-11.7" width="23.4" height="23.4" className="miniBird" />
        </g>
      )}
    </g>
  )
}
const joker: Path[] = (
  ['shortLeft', 'midLeft', 'longLeft', 'shortRight', 'midRight', 'longRight'] as Zone[]
).map((from) => ({ from, to: from.endsWith('Left') ? 'midRight' : 'midLeft' }))
function Diagram({ face, highlight }: { face: Face; highlight?: boolean }) {
  const isJoker = face.move === 'joker'
  const routes = isJoker ? joker : (cards[face.id] as Path[])
  return (
    <svg className="map" viewBox="-4 -5 108 150" preserveAspectRatio="none" aria-hidden>
      <path d="M0 0H100V140H0Z" fill="#38b877" />
      <path d="M8 8H92V132H8Z" fill="#61cf81" />
      <path d="M8 49H92V91H8Z" fill="#54c67a" />
      <path
        d="M0 0H100V140H0ZM8 0V140M92 0V140M0 8H100M0 132H100M50 0V49M50 140V91M0 49H100M0 91H100"
        fill="none"
        stroke="#f4fff5"
        strokeWidth="1.48"
        strokeLinejoin="round"
      />
      <path d="M0 71H100" stroke="#125750" strokeOpacity=".47" strokeWidth="2.5" />
      <path d="M0 70H100" stroke="#fff" strokeWidth="2.1" strokeDasharray="2.6 1.7" />
      <path d="M-1 67V73M101 67V73" stroke="#27306a" strokeWidth="3.7" strokeLinecap="round" />
      {routes.map(({ from, to }, i) => (
        <Route
          from={from}
          to={to}
          key={i}
          muted={!!highlight && face.from !== from}
          drawTarget={!isJoker || i % 3 === 0}
        />
      ))}
    </svg>
  )
}
function Special({ face }: { face: Face }) {
  const { move } = face
  const out = move === 'calledOut' || move === 'challenge' || move === 'serveOut'
  if (move === 'joker') return <Diagram face={face} />
  return (
    <div className={'specialArt ' + move}>
      <div className="burst" />
      {out && <div className="boundary" />}
      <img
        alt=""
        src={move === 'winPoint' ? cup : move === 'winningSmash' ? smash : bird}
        draggable={false}
      />
      <strong>{move === 'calledOut' ? 'OUT !' : move === 'challenge' ? 'IN / OUT' : label[move]}</strong>
      <i>✦</i>
      <i>✦</i>
    </div>
  )
}
export function Card({ face, highlight = false }: { face: Face; highlight?: boolean }) {
  const pair = cards[face.id],
    service = face.id <= 4,
    special = !face.from
  const title = pair.map((f) => shotName(f.move, f.from))
  const mixed = title.length > 1 && title[0] !== title[1]
  const combined = service && mixed ? 'Services' : mixed ? title.join(' / ') : title[0]
  return (
    <div
      className={
        'cardFace ' +
        (service ? 'service' : special ? (face.move === 'joker' ? 'special joker' : 'special') : 'technical')
      }
      aria-hidden
    >
      <div className="cardInside">
        <div className="cardTitle">
          {special ? (
            <span>
              {isRuling(face.move) ? 'Challenge' : face.move === 'joker' ? 'Joker' : 'Spéciale'}
            </span>
          ) : (
            <span
              className={mixed && !service ? 'mixed' : ''}
              style={{ '--letters': combined.length } as CSSProperties}
            >
              {combined}
            </span>
          )}
        </div>
        <div className="cardWindow">
          {special ? <Special face={face} /> : <Diagram face={face} highlight={highlight} />}
        </div>
        <div className="foil" />
      </div>
    </div>
  )
}
