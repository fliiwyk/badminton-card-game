import { useEffect, useRef, type CSSProperties } from 'react'
import { buildArena } from './game/arena'
import { type Face, type Side, other, zones } from './game/engine'
import { position } from './game/layout'
import bird from './assets/render/bird.webp'

type Point = { x: number; y: number }
function coordinates(p: Point) {
  return { left: p.x * 100 + '%', top: p.y * 100 + '%' }
}
function Track({ a, b, preview = false }: { a: Point; b: Point; preview?: boolean }) {
  const line = 'M' + a.x * 1000 + ' ' + a.y * 500 + 'L' + b.x * 1000 + ' ' + b.y * 500
  const angle = (Math.atan2((b.y - a.y) * 0.5, b.x - a.x) * 180) / Math.PI
  return (
    <g className={preview ? 'forecast' : 'flight'}>
      <path d={line} className="shadowLine" />
      <path d={line} className="dashLine" />
      <g
        transform={
          'translate(' +
          (a.x + (b.x - a.x) * 0.69) * 1000 +
          ' ' +
          (a.y + (b.y - a.y) * 0.69) * 500 +
          ') rotate(' +
          angle +
          ')'
        }
      >
        <path
          d="M-10-13L12 0 -10 13"
          fill="none"
          stroke="#102551"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M-10-13L12 0 -10 13"
          fill="none"
          stroke={preview ? '#79eeff' : '#fff'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  )
}
export function Arena({
  face,
  receiver,
  reduced,
  preview,
}: {
  face: Face
  receiver: Side
  reduced: boolean
  preview?: Face
}) {
  const mount = useRef<HTMLDivElement>(null)
  const scene = useRef<ReturnType<typeof buildArena> | null>(null)
  useEffect(() => {
    try {
      scene.current = buildArena(mount.current!)
    } catch {
      mount.current!.classList.add('flat')
    }
    return () => scene.current?.destroy()
  }, [])
  useEffect(() => scene.current?.shoot(face, receiver, reduced), [face, receiver, reduced])
  const a = position(face.from ?? 'midLeft', other(receiver))
  const b = position(face.to ?? 'midRight', receiver)
  const next = preview?.to ? position(preview.to, other(receiver)) : undefined
  const origin = preview?.from ? position(preview.from, receiver) : b
  const jokerSide = face.move === 'joker' ? receiver : preview?.move === 'joker' ? other(receiver) : undefined
  return (
    <div className="arena" aria-hidden>
      <div className="timber">
        <div className="boards">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <i className="bolt" />
        <i className="bolt" />
        <i className="bolt" />
        <i className="bolt" />
        <div className="court">
          <svg className="courtFloor" viewBox="0 0 1000 500" preserveAspectRatio="none">
            <path fill="#195d501c" d="M0 0H1000V500H0ZM60 38H940V462H60Z" fillRule="evenodd" />
            <path
              d="M4 4H996V496H4ZM60 4V496M940 4V496M4 38H996M4 462H996M352 4V496M648 4V496M4 250H352M648 250H996"
              fill="none"
              stroke="#faffde"
              strokeWidth="6"
            />
            <path d="M508 0H533V500H508Z" fill="#084b4669" />
          </svg>
          <div className="net">
            <i />
            <i />
          </div>
          <svg className="flightMap" viewBox="0 0 1000 500" preserveAspectRatio="none">
            {face.from && (
              <g opacity={next ? 0.53 : 1}>
                <Track a={a} b={b} />
                <circle
                  cx={a.x * 1000}
                  cy={a.y * 500}
                  r="12"
                  fill={receiver ? '#168bff' : '#fe4a3e'}
                  stroke="white"
                  strokeWidth="4"
                />
              </g>
            )}
            {next && <Track a={origin} b={next} preview />}
          </svg>
          {face.to && <div className="landing" style={coordinates(b)} />}
          {jokerSide !== undefined &&
            (['midLeft', 'midRight'] as const).map((zone) => (
              <div key={zone} className="landing future" style={coordinates(position(zone, jokerSide))} />
            ))}
          {next && <div className="landing future" style={coordinates(next)} />}
          <div
            className="projectile"
            hidden={!face.to}
            ref={mount}
            style={{ '--end-x': b.x * 100 + '%', '--end-y': b.y * 100 + '%' } as CSSProperties}
          >
            <div className="contact" />
            <img alt="" className="stillBird" src={bird} />
          </div>
          {face.to && (
            <div
              className={
                'zoneTag ' +
                (b.y > 0.5 ? 'south' : 'north') +
                (b.x < 0.18 ? ' west' : b.x > 0.82 ? ' east' : '')
              }
              style={coordinates(b)}
            >
              {zones[face.to]}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
