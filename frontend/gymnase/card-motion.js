// The hand, the pile and the moving cards all live in the court's SVG coordinates.
// Re-evaluate the poses on resize, including while the game clock is paused.
const $ = (id) => document.getElementById(id)
const mix = (a, b, t) => a + (b - a) * t
const clamp = (t) => Math.min(1, Math.max(0, t))
function ease(t) {
  t = clamp(t)
  return t * t * (3 - 2 * t)
}
function interpolate(a, b, t) {
  return {
    x: mix(a.x, b.x, t),
    y: mix(a.y, b.y, t),
    angle: mix(a.angle, b.angle, t),
    scale: mix(a.scale, b.scale, t),
  }
}
function transform(el, { x, y, angle, scale }) {
  el.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${scale})`)
}
export function cardSprite(id, backId = 'cardBack') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'g')
  node.innerHTML = `<rect x="-180" y="-257" width="360" height="520" rx="15" fill="#0b2228"/>
    <g><use href="#${backId}" transform="scale(1.73 1.715)"/>${id ? '<use x="-180" y="-257" href="#face-' + id + '"/>' : ''}</g>`
  $('cardMotion').append(node)
  const [shadow, paper] = node.children
  const [back, face] = paper.children
  return (pose, lift, flip = 1) => {
    transform(node, pose)
    // Project the width of the card as it turns around its long edge.
    const width = Math.max(0.018, Math.abs(Math.cos(flip * Math.PI)))
    const tilt = Math.sin(flip * Math.PI) * 5
    paper.setAttribute('transform', `skewY(${tilt}) scale(${width} 1)`)
    back.style.display = flip < 0.5 ? '' : 'none'
    if (face) face.style.display = flip < 0.5 ? 'none' : ''
    shadow.setAttribute('transform', `translate(${lift * 13} ${14 + lift * 31}) scale(${width} 1)`)
    shadow.setAttribute('opacity', 0.38 - lift * 0.18)
  }
}
export const pairDelay = 0.18

export function createCardTable(motion) {
  const sprite = motion?.sprite ?? cardSprite
  const slide = motion?.slide ?? transform
  const hand = $('hand'),
    rival = $('rivalHand')
  let layout, shown, handSlots
  function configure(next) {
    layout = next
    motion?.resize(layout)
    const { left, right, narrow } = layout
    transform($('previous'), left)
    transform($('deck'), right)
    $('stackTop').setAttribute(
      'transform',
      narrow ? 'translate(-120 0) rotate(5) scale(.34)' : 'translate(0 -14) rotate(6) scale(.66)',
    )
    if (shown) show(shown)
    arrangeRival()
    arrange(handSlots)
  }
  function inHand(i, n) {
    const { narrow, baseHeight, boardWidth, trayTop } = layout
    // Fit all cards, even after several unsuccessful runs of three draws.
    if (narrow || n > 10) {
      const height = baseHeight - trayTop - (layout.tall ? 104 : narrow ? 75 : 60)
      const width = narrow ? 1165 : boardWidth - 94
      let scale = 0,
        cols = n
      for (let rows = 1; rows <= n; rows++) {
        const columns = Math.ceil(n / rows)
        const fit = Math.min(width / (columns * 392), height / (rows * 590))
        if (fit > scale) {
          scale = fit
          cols = columns
        }
        if (height / (rows * 590) <= scale) break
      }
      const row = Math.floor(i / cols)
      const count = Math.min(cols, n - row * cols)
      return {
        x: 800 + ((i % cols) - (count - 1) / 2) * scale * 392,
        y: trayTop + height / 2 + (row - (Math.ceil(n / cols) - 1) / 2) * scale * 590,
        angle: 0,
        scale,
      }
    }
    const space = baseHeight - trayTop
    const scale = Math.min((space - 92) / 520, (boardWidth - 94) / (n * 392), 0.595)
    const spacing = scale * 397
    const d = i - (n - 1) / 2
    return {
      x: 800 + d * spacing,
      y: trayTop + (space - 45) / 2 + d * d * 0.93,
      angle: d * (n > 8 ? 0.57 : 1.04),
      scale,
    }
  }

  // Never pass the opponent's card identities to this view. A played card
  // leaves from the left of the fan and replacements join on the right.
  function rivalPose(i, n) {
    const { header, headerTop = 140, boardWidth, tall, narrow } = layout
    const available = tall ? boardWidth - 108 : narrow ? boardWidth - 718 : boardWidth - 902
    const scale = Math.min(tall ? (header - headerTop - 16) / 545 : 0.19, available / (n * 345))
    const d = i - (n - 1) / 2
    const spacing = Math.min(scale * 405, (available - 380 * scale) / Math.max(1, n - 1))
    const fan = d * Math.min(1, 9 / Math.max(1, n - 1))
    return {
      x: 800 + d * spacing,
      y: (tall ? (header + headerTop) / 2 : 64) - fan * fan * 0.39,
      angle: -fan * 1.35,
      scale,
    }
  }
  function arrangeRival(from = rival.children.length, to = rival.children.length, t = 1) {
    const move = from === to ? transform : slide
    Array.from(rival.children).forEach((el, i) => {
      const start = rivalPose(i + Math.max(0, from - to), from)
      move(el, interpolate(start, rivalPose(i, to), t))
    })
  }
  function showRival(count) {
    if (rival.children.length === count) return
    rival.innerHTML = '<g><use href="#backClub" transform="scale(1.73 1.715)"/></g>'.repeat(count)
    rival.setAttribute('aria-label', `Main de l’ordinateur · ${count} cartes face cachée`)
    arrangeRival()
  }
  function onPile(pair, behind) {
    const { narrow, strip } = layout
    const scale = narrow ? Math.min(0.435, (strip - 20) / 565) : pair ? 0.399 : 0.42
    const x = pair ? (behind ? 44 : -21) * scale : 0
    return { x, y: (narrow ? 0 : -14) - (behind ? scale * 18 : 0), angle: behind ? 8 : -3.5, scale }
  }
  function show(shot) {
    shown = shot
    const bonus = $('bonusCard'),
      card = $('playedCard')
    bonus.style.display = shot.winPoint ? '' : 'none'
    if (shot.winPoint) {
      bonus.firstElementChild.setAttribute('href', '#face-' + shot.winPoint)
      transform(bonus, onPile(true, true))
    }
    card.firstElementChild.setAttribute('href', '#face-' + shot.id)
    transform(card, onPile(Boolean(shot.winPoint), false))
    $('prevName').setAttribute(
      'font-size',
      Math.min(layout.narrow ? 48 : 32, (layout.narrow ? 830 : 345) / $('prevName').textContent.length),
    )
  }
  function arrange(slots = hand.children.length) {
    handSlots = slots
    Array.from(hand.children).forEach((el, i) => transform(el, inHand(i, slots)))
  }
  function slideHand(before, after, t, fromCount, toCount) {
    for (const node of hand.children) {
      const id = Number(node.dataset.id)
      const i = before.indexOf(id)
      const j = after.indexOf(id)
      if (fromCount === toCount && i === j) continue
      const from = inHand(i, fromCount)
      const to = inHand(j, toCount)
      slide(node, motion ? motion.handPose(from, to, t, j, after.length) : interpolate(from, to, ease(t)))
    }
  }
  function clear() {
    motion?.clear()
    $('cardMotion').replaceChildren()
    $('previousContents').style.removeProperty('opacity')
  }
  function place(shot, source, remaining, opponent, drop) {
    const ids = shot.winPoint ? [shot.winPoint, shot.id] : [shot.id]
    const cards = ids.map((id) => sprite(id, 'backClub'))
    return (progress) => {
      // Retire the old face and its caption together as the next card lands.
      $('previousContents').style.opacity = 1 - ease((progress - 0.57) / 0.3)
      const shift = ease((progress - 0.18) / 0.7)
      const held = rival.children.length
      if (opponent) arrangeRival(held + cards.length, held, shift)
      else slideHand(source, remaining, (progress - 0.18) / 0.7, source.length, handSlots)
      cards.forEach((paint, i) => {
        const { left } = layout
        const local = onPile(ids.length === 2, ids.length === 2 && i === 0)
        const end = {
          ...local,
          x: left.x + local.x * left.scale,
          y: left.y + local.y * left.scale,
          scale: local.scale * left.scale,
        }
        const picked = drop?.id === ids[i]
        const start = picked
          ? drop.pose
          : opponent
            ? rivalPose(i, held + cards.length)
            : inHand(source.indexOf(ids[i]), source.length)
        if (!opponent && !picked) start.y -= 21 * start.scale
        const delay = ids.length === 2 ? pairDelay : 0
        const t = clamp((progress - delay * i) / (1 - delay))
        if (motion) {
          const frame = motion.placement(start, end, t, opponent, picked && drop.dragged, drop?.lift)
          paint(frame.pose, frame.lift, frame.flip)
          return
        }
        const travel = ease(t / 0.89)
        const lift = Math.sin(travel * Math.PI)
        const pose = interpolate(start, end, travel)
        // The card lifts, follows a shallow arc, then settles flat on the pile.
        pose.x -= (opponent ? 78 : 35) * lift
        pose.y -= (opponent ? 10 : 48) * lift
        pose.angle += lift * (opponent ? -6 : -9)
        pose.scale *= 1 + 0.17 * lift - 0.022 * Math.sin(Math.PI * clamp((t - 0.86) / 0.14))
        paint(pose, lift, opponent ? ease((t - 0.08) / 0.54) : 1)
      })
    }
  }
  function deal(source, final, opponentCount, drawFrame) {
    const drawn = final.filter((id) => !source.includes(id))
    const cards = opponentCount
      ? Array.from({ length: opponentCount }, () => sprite(undefined, 'backClub'))
      : drawn.map((id) => sprite(id))
    return (progress) => {
      const shift = ease(progress / 0.77)
      const total = rival.children.length + opponentCount
      if (opponentCount) arrangeRival(rival.children.length, total, shift)
      else slideHand(source, final, progress / 0.77, handSlots, final.length)
      cards.forEach((paint, i) => {
        const { right, narrow } = layout
        const start = narrow
          ? { x: right.x - 120 * right.scale, y: right.y, angle: 5, scale: (0.34 * right.scale) / 1.73 }
          : { x: right.x, y: right.y - 14 * right.scale, angle: 6, scale: (0.66 * right.scale) / 1.73 }
        const end = opponentCount
          ? rivalPose(rival.children.length + i, total)
          : inHand(final.indexOf(drawn[i]), final.length)
        const delay = cards.length > 1 ? 0.23 : 0
        const t = clamp((progress - i * delay) / (1 - delay * (cards.length - 1)))
        if (drawFrame) {
          const frame = drawFrame(start, end, t)
          paint(frame.pose, frame.lift, opponentCount ? 0 : frame.flip)
          return
        }
        const travel = ease(t)
        const lift = Math.sin(travel * Math.PI)
        const pose = interpolate(start, end, travel)
        pose.x += lift * (opponentCount ? 38 : -66)
        pose.y -= lift * 24
        pose.scale *= 1 + 0.16 * lift
        pose.angle += lift * (opponentCount ? 5 : -9)
        paint(pose, lift, opponentCount ? 0 : ease((t - 0.15) / 0.58))
      })
    }
  }
  return { configure, show, showRival, arrange, place, deal, clear }
}
