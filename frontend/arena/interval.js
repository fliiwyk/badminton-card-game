// The point and the set belong to the same player. Keep their two scores
// separate, and present the set score in winner-first order on the banner.
export function setResult(number, name, scores, winner) {
  const set = number === 1 ? 'Premier set' : 'Deuxième set'
  const who = name === 'Vous' ? 'vous' : name === 'Ordinateur' ? 'l’ordinateur' : 'le ' + name.toLowerCase()
  return {
    set,
    who,
    title: set + ' remporté par ' + who,
    points: [scores[winner], scores[1 - winner]],
  }
}

const ease = (t, a, b) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)))
  return u * u * (3 - 2 * u)
}

export function setBanner(stage, result, cue, onFinish, reduced = false) {
  const layer = document.createElement('div')
  layer.id = 'setBanner'
  layer.setAttribute('role', 'status')
  layer.innerHTML = `<div class="setRibbon">
    <div class="setHeading"><strong></strong> <span>remporté par</span></div>
    <div class="setLine"><strong></strong><b></b><b></b></div>
  </div>`
  const ribbon = layer.firstElementChild
  const [heading, line] = ribbon.children
  const [name, won, lost] = line.children
  heading.firstElementChild.textContent = result.set
  name.textContent = result.who
  won.textContent = result.points[0]
  lost.textContent = result.points[1]
  layer.setAttribute('aria-label', result.title + ', ' + result.points.join(' à '))
  stage.inert = true
  stage.after(layer)
  let swept = false
  function render(t) {
    const leave = ease(t, 0.865, 1)
    const enter = ease(t, 0, 0.155)
    const wipe = ease(t, 0.075, 0.26)
    const count = ease(t, 0.19, 0.32)
    // Keep the dimmed court continuous with the point recap.
    layer.style.opacity = 1 - leave
    heading.style.opacity = enter
    heading.style.transform = `translateX(${-12 * (1 - enter) + 8 * leave}%)`
    line.style.clipPath = `inset(0 ${100 * (1 - wipe)}% 0 ${100 * leave}%)`
    line.style.transform = `translateX(${6 * (1 - wipe)}%) skewX(-9deg)`
    for (const cell of [won, lost]) cell.style.transform = `translateY(${100 * (1 - count)}%)`
    if (!reduced && !swept && t >= 0.08) {
      swept = true
      cue('paper', { rate: 0.76, pan: -0.15 })
    }
  }
  function finish() {
    layer.remove()
    stage.inert = false
    onFinish()
  }
  if (reduced) {
    render(0.5)
    return { ms: 2000, finish }
  }
  render(0)
  return { ms: 2460, render, finish }
}

// The next set is announced as the last cards land, before the service.
export function titleOpacity(secondsAfterDeal) {
  return ease(secondsAfterDeal, -0.27, 0.01) * (1 - ease(secondsAfterDeal, 0.66, 0.93))
}
