// Name a player inside a sentence. An online nickname stays as it was typed.
export function inSentence(name) {
  if (name === 'Vous') return 'vous'
  if (name === 'Ordinateur') return 'l’ordinateur'
  return /^Joueur [12]$/.test(name) ? 'le ' + name.toLowerCase() : name
}

// The point and the set belong to the same player. Keep their two scores
// separate, and present the set score in winner-first order on the banner.
export function setResult(number, name, scores, winner) {
  const set = number === 1 ? 'Premier set' : 'Deuxième set'
  const who = inSentence(name)
  return {
    set,
    who,
    title: set + ' remporté par ' + who,
    points: [scores[winner], scores[1 - winner]],
  }
}

export const ease = (t, a, b) => {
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
  function finish(cancel = false) {
    layer.remove()
    stage.inert = false
    if (!cancel) onFinish()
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

// Present the tie after the point has actually landed. No input is required
// and the shared opening controls can skip directly to the point recap.
export function moneytimeBanner(stage, scores, reduced, onFinish) {
  const layer = document.createElement('div')
  layer.id = 'moneytime'
  layer.setAttribute('role', 'status')
  layer.innerHTML = `<div class="moneyBoard">
    <div class="tieScore"><b>${scores[0]}</b><span>Égalité</span><b>${scores[1]}</b></div>
    <strong>Money<em>time</em></strong>
    <div class="tieRule">Deux points d’écart pour gagner</div>
  </div>`
  layer.setAttribute(
    'aria-label',
    'Égalité ' + scores.join(' à ') + '. Moneytime. Deux points d’écart pour gagner.',
  )
  const [score, title, rule] = layer.firstElementChild.children
  stage.inert = true
  stage.after(layer)
  function render(t) {
    const enter = ease(t, 0, 0.13)
    const land = ease(t, 0.055, 0.22)
    const explain = ease(t, 0.16, 0.3)
    const exit = ease(t, 0.87, 1)
    layer.style.opacity = enter * (1 - exit)
    score.style.transform = `translateY(${-60 * (1 - enter)}%)`
    title.style.transform = `scale(${0.77 + 0.23 * land + 0.06 * Math.sin(land * Math.PI)})`
    title.style.opacity = land
    rule.style.transform = `translateY(${45 * (1 - explain)}%)`
    rule.style.opacity = explain
  }
  function finish(cancel = false) {
    layer.remove()
    stage.inert = false
    if (!cancel) onFinish()
  }
  render(reduced ? 0.5 : 0)
  return { ms: reduced ? 1800 : 2540, render: reduced ? undefined : render, finish }
}
