// Local coordinates follow the shuttle's axis. The negative x side is the
// feather skirt. Grow the wake only over ground already covered by the cork.
export function flamePose(stroke, frame) {
  if (!frame || !stroke.fire || frame.u <= 0 || frame.u >= 1) return null
  const distance = Math.hypot(frame.x - stroke.start[0], frame.y - stroke.start[1])
  const big = stroke.fire === 2
  const wave = frame.roll * 1.55
  const heat = Math.min(1, frame.u * 7, (1 - frame.u) * 7)
  const length = Math.min(distance - 18, (big ? 193 : 91) * (1 + 0.07 * Math.cos(wave)) * heat)
  if (length <= 0) return null
  return {
    length,
    width: (big ? 1.5 : 0.92) * Math.sqrt(heat) * (1 + Math.sin(wave) * 0.065),
    curl: Math.cos(wave * 0.74) * 5,
    flick: Math.sin(wave) * 8,
  }
}

export function createFlame(shadow) {
  shadow.insertAdjacentHTML(
    'beforebegin',
    `
    <g id="smashFire" display="none" pointer-events="none" aria-hidden="true">
      <path/><path/><path/>
      <path fill="#ffffcd"/>
    </g>`,
  )
  const fire = shadow.previousElementSibling
  const [edge, orange, gold, core] = fire.children
  let golden
  return (stroke, frame) => {
    const pose = flamePose(stroke, frame)
    if (!pose) {
      fire.setAttribute('display', 'none')
      return
    }
    const { length, width, curl: c, flick: f } = pose
    if (golden !== stroke.golden) {
      golden = stroke.golden
      edge.setAttribute('fill', golden ? '#ff8311' : '#f3411b')
      orange.setAttribute('fill', golden ? '#ffc020' : '#ff9515')
      gold.setAttribute('fill', golden ? '#ffeb73' : '#ffdf4b')
    }
    fire.removeAttribute('display')
    fire.setAttribute(
      'transform',
      `translate(${frame.seen.x} ${frame.seen.y}) rotate(${(frame.seen.angle * 180) / Math.PI}) translate(-18 0) scale(${length / 100} ${width})`,
    )
    edge.setAttribute(
      'd',
      `M4 0 Q1 -16 -18 -17 Q-33 -18 -51 ${-23 + c} Q-47 -15 -33 -11
      C-53 -13 -64 ${f - 4} -92 ${f - 6} Q-82 ${f + 1} -62 ${c + 4} Q-49 5 -46 10
      Q-55 13 -67 ${14 - c} Q-57 ${20 - c} -34 17 Q0 21 4 0Z
      M-78 ${13 - c} l-13 -2 q7 5 13 2 M-62 ${-18 + c} l-16 -5 q8 8 16 5`,
    )
    orange.setAttribute(
      'd',
      `M3 0 Q-1 -14 -18 -14 L-36 ${-16 + c / 2} L-26 -8
      C-52 -11 -62 ${f} -100 ${f - 5} Q-82 ${f + 3} -59 ${c + 4} Q-42 6 -33 10
      L-53 ${15 - c / 2} Q-4 20 3 0Z`,
    )
    gold.setAttribute(
      'd',
      `M2 0 Q-5 -12 -32 -8 L-23 -4 Q-34 -6 -66 ${f / 2} Q-35 2 -25 6
      L-36 11 Q-3 15 2 0Z`,
    )
    core.setAttribute('d', `M1 0 Q-4 -9 -24 -5 L-18 -2 L-46 ${c / 2} Q-32 1 -21 5 Q-3 10 1 0Z`)
  }
}
