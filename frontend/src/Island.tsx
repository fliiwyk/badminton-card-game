import { useEffect, useRef, useId } from 'react'

// A repeatable caustic pattern. Drawing it once keeps the board idle between turns.
function water(canvas: HTMLCanvasElement) {
  const w = 1680,
    h = 1050
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  let seed = 81203
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const nodes = Array.from({ length: 24 }, (_, j) =>
    Array.from({ length: 24 }, (_, i) => ({
      x: (i - 3 + random() * 0.83) * 94,
      y: (j - 3 + random() * 0.87) * 58,
    })),
  )
  const data = ctx.createImageData(w, h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u =
        x +
        8 * Math.sin(0.014 * x + 0.035 * y) +
        6 * Math.cos(0.05 * y - 0.025 * x) +
        3 * Math.sin(0.104 * y + 0.04 * x)
      const v =
        y +
        9 * Math.sin(x * 0.027 + y * 0.052) +
        5 * Math.cos(0.046 * x - 0.02 * y) +
        1.4 * Math.cos(x * 0.08 + 0.135 * y)
      let d1 = 1e7,
        d2 = 1e7
      const ix = 3 + Math.floor(u / 94),
        iy = 3 + Math.floor(v / 58)
      for (let j = iy - 1; j <= iy + 1; j++)
        for (let i = ix - 1; i <= ix + 1; i++) {
          const n = nodes[j][i],
            d = (n.x - u) ** 2 + ((n.y - v) * 1.47) ** 2
          if (d < d1) {
            d2 = d1
            d1 = d
          } else if (d < d2) d2 = d
        }
      const a = 4 * (y * w + x)
      const edge = Math.sqrt(d2) - Math.sqrt(d1)
      const light =
        Math.max(0, 1 - edge / 12) ** 2 * (0.32 + 0.31 * Math.cos(0.015 * v + 0.019 * u) + random() * 0.11)
      const ripple = 12 * Math.sin(0.013 * u + 0.012 * v) * Math.cos(0.023 * v - 0.009 * u)
      const wave = light * 82 + random() * 5 + ripple
      data.data[a] = 36 + wave
      data.data[a + 1] = 130 + wave
      data.data[a + 2] = 185 + wave * 0.6
      data.data[a + 3] = 255
    }
  ctx.putImageData(data, 0, 0)
  for (let i = 0; i < 190; i++) {
    const x = random() * w,
      y = random() * h,
      s = random()
    ctx.fillStyle = 'rgba(236,255,255,' + (0.24 + s * 0.68) + ')'
    ctx.beginPath()
    if (s > 0.72) {
      const size = 2 + random() * 7
      ctx.moveTo(x, y - size)
      for (let j = 0; j < 4; j++) {
        const a = (j * Math.PI) / 2
        ctx.quadraticCurveTo(x, y, x + Math.cos(a) * size, y + Math.sin(a) * size)
      }
    } else ctx.ellipse(x, y, 1 + random() * 3, 1 + random(), 0, 0, 2 * Math.PI)
    ctx.fill()
  }
}
function Fronds({ bottom = false }: { bottom?: boolean }) {
  const id = useId().replace(/:/g, '')
  const leaves = bottom ? [-25, 12, 43, 78] : [-8, 26, 64, 100]
  return (
    <svg className="foliage" viewBox="0 0 360 295" fill="none" aria-hidden>
      <defs>
        <linearGradient id={id + 'p'} x2=".95" y2=".42">
          <stop stopColor="#0d464d" />
          <stop offset=".47" stopColor="#12a061" />
          <stop offset="1" stopColor="#87d636" />
        </linearGradient>
        <linearGradient id={id + 'q'} x2=".15" y2="1">
          <stop stopColor="#abec36" />
          <stop offset=".45" stopColor="#34ae3e" />
          <stop offset=".9" stopColor="#058268" />
        </linearGradient>
        <radialGradient id={id + 'f'}>
          <stop stopColor="#ffde49" />
          <stop offset=".26" stopColor="#ff9750" />
          <stop offset=".66" stopColor="#ff5c46" />
          <stop offset="1" stopColor="#ff7862" />
        </radialGradient>
      </defs>
      {leaves.map((rot, j) => (
        <g
          key={j}
          transform={
            'translate(12 8) rotate(' + rot + ') scale(' + (j === 0 ? 1.12 : j === 2 ? 0.94 : 0.8) + ')'
          }
        >
          <path d="M-31-12Q146-55 307 44Q208 4 136 12Q72 20-31-12" fill="#04565a" />
          {Array.from({ length: 12 }, (_, i) => {
            const x = i * 21 - 5,
              y = 0.0012 * x * x - 0.21 * x
            const rise = 88 * Math.sin(((i + 2) / 15) * Math.PI) + 18
            return (
              <g key={i} transform={'translate(' + x + ' ' + y + ') rotate(' + (i * 2.7 - 13) + ')'}>
                <path d={'M0 5Q15 -46 96 ' + -rise * 0.68 + 'Q78 -17 0 8'} fill={'url(#' + id + 'q)'} />
                <path d={'M1 1Q49 12 93 ' + rise * 0.88 + 'Q22 57 1 1'} fill={'url(#' + id + 'p)'} />
                <path
                  d={'M7 8Q46 27 81 ' + rise * 0.775}
                  stroke="#b8ef36"
                  strokeOpacity=".36"
                  strokeWidth="1.7"
                />
              </g>
            )
          })}
          <path d="M-6 2Q142-29 289 43" stroke="#1b673c" strokeWidth="7" strokeLinecap="round" />
          <path d="M-6-1Q142-32 289 43" stroke="#b7e451" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {bottom && (
        <g transform="translate(63 59)">
          {Array.from({ length: 5 }, (_, i) => (
            <path
              key={i}
              transform={'rotate(' + 72 * i + ')'}
              d="M-5 4C-44-13-34-47-11-40C-1-58 34-32 5 7Z"
              fill={'url(#' + id + 'f)'}
              stroke="#d9473c"
              strokeWidth="1.8"
            />
          ))}
          <circle r="10" fill="#ffbb27" />
          <circle r="6" fill="#fff774" />
        </g>
      )}
    </svg>
  )
}

export function Island() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!ref.current!.dataset.ready) {
      water(ref.current!)
      ref.current!.dataset.ready = '1'
    }
  }, [])
  return (
    <div className="island" aria-hidden>
      <canvas className="waves" ref={ref} />
      <div className="palm nw">
        <Fronds />
      </div>
      <div className="palm ne">
        <Fronds />
      </div>
      <div className="palm sw">
        <Fronds bottom />
      </div>
      <div className="palm se">
        <Fronds bottom />
      </div>
    </div>
  )
}
