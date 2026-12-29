import { shotName } from '../src/game/labels'
import { icon } from './home'
import { setTable } from '../gymnase/sets'
import { inSentence } from './interval'

// The public top card remains the scoring stroke even if the rally ends on a draw.
// OUT, on the other hand, is itself the last card. Its target is in the public log.
export function describePoint(game, names) {
  const { top, server, history } = game
  const subject = (name) => (name === 'Ordinateur' ? 'L’ordinateur' : name)
  // On a Let, the blocked player still has the turn and may be the server.
  const again = game.phase === 'let'
  const side = again ? game.turn : 1 - server
  const loser = subject(names[side])
  const you = loser === 'Vous'
  const previous = history.slice(0, -2).findLast((e) => e.move !== 'draw' && e.move !== 'point')
  const previousName = previous && shotName(previous.move, previous.from, previous.winPoint)
  const title = shotName(top.move, top.from)
  const single = (detail) => ({ ids: [top.id], title, detail })
  if (top.winPoint !== undefined) {
    return {
      ids: [top.id, top.winPoint],
      title: title + ' + Point gagnant',
      detail: loser + (you ? ' n’aviez' : ' n’avait') + ' pas de Challenge OUT pour contrer ce coup.',
    }
  }
  switch (top.move) {
    case 'calledOut':
      return single(
        previousName
          ? (names[server] === 'Vous' ? 'Vous avez' : subject(names[server]) + ' a') +
              ' contré « ' +
              previousName +
              ' » en annonçant le volant dehors.'
          : game.pointReason,
      )
    case 'challenge': {
      const out = top.call === 'out'
      const challenger = names[out ? server : 1 - server]
      return {
        ids: [top.id],
        title: 'Challenge · ' + top.call.toUpperCase(),
        detail:
          (challenger === 'Vous' ? 'Vous avez' : subject(challenger) + ' a') +
          ' contesté' +
          (previousName ? ' « ' + previousName + ' »' : ' le coup') +
          (out
            ? '. L’arbitre annonce OUT, le volant était dehors.'
            : '. L’arbitre annonce IN, le volant était bon et ' +
              inSentence(names[server]) +
              (names[server] === 'Vous' ? ' marquez.' : ' marque.')),
      }
    }
    case 'serveOut':
      return single('Le volant touche le filet et retombe côté serveur. Le réceptionneur marque le point.')
    case 'winningSmash':
      return single(
        (previousName ? 'Après « ' + previousName + ' », cette' : 'Cette') +
          ' carte spéciale remporte le point en l’absence de Challenge OUT.',
      )
    default:
      if (game.draws === 3 || !game.deck.length)
        return single(
          (game.draws === 3
            ? loser + (you ? ' n’avez' : ' n’a') + ' trouvé aucun retour en trois pioches.'
            : 'La pioche est vide et aucun retour n’est possible.') +
            (again ? (you ? ' Votre' : ' Son') + ' Let du set est utilisé et personne ne marque.' : ''),
        )
      return single(game.pointReason)
  }
}

function finalScore(stats, names, score, cards, info) {
  const { mode, goal, time, points, breakdown } = stats
  cards.setAttribute('role', 'group')
  cards.setAttribute('aria-label', 'Dernier point')
  cards.append(info)
  const meta = document.createElement('div')
  meta.className = 'finalMeta'
  meta.innerHTML = `<span>${mode} · ${goal} points</span><span>${icon('clock')}<span class="sr">Durée du match</span>${time}</span>`
  score.before(meta)

  // Each segment represents a rally, in order, in the player's score colour.
  const strip = document.createElement('div')
  strip.className = 'pointStrip'
  strip.setAttribute('role', 'img')
  strip.setAttribute('aria-label', 'Points dans l’ordre du match. ' + points.map((p) => names[p]).join(', '))
  let tally = [0, 0],
    set = 0
  for (const p of points) {
    tally[p]++
    const mark = document.createElement('span')
    mark.dataset.side = p
    mark.dataset.set = set + 1
    mark.title = 'Set ' + (set + 1) + ' · ' + names[p] + ' · ' + tally.join(' – ')
    if (tally.every((v, i) => stats.sets[set][i] === v)) {
      tally = [0, 0]
      set++
      if (set < stats.sets.length) mark.className = 'setBreak'
    }
    strip.append(mark)
  }
  const rows = document.createElement('div')
  rows.className = 'figures'
  const row = (label, values, detail) => {
    const line = document.createElement('div')
    line.title = detail
    line.setAttribute('role', 'group')
    line.setAttribute('aria-label', `${label}. ${names[0]} ${values[0]}, ${names[1]} ${values[1]}.`)
    line.innerHTML = `<b>${values[0]}</b><span>${label}</span><b>${values[1]}</b>`
    rows.append(line)
  }
  const record = document.createElement('div')
  record.className = 'rallyRecord'
  const tabs = document.createElement('div')
  tabs.className = 'statPeriod'
  tabs.setAttribute('role', 'group')
  tabs.setAttribute('aria-label', 'Statistiques du match ou par set')
  rows.setAttribute('aria-live', 'polite')
  function show(index) {
    const { hits, winners, outs, longest, smashes, faults } = index === 0 ? stats : breakdown[index - 1]
    Array.from(tabs.children).forEach((tab, i) => tab.setAttribute('aria-pressed', String(index === i)))
    for (const mark of strip.children)
      mark.style.opacity = index && Number(mark.dataset.set) !== index ? '0.18' : '1'
    rows.replaceChildren()
    row(
      hits[0] + hits[1] + ' coups joués',
      hits,
      'Services compris. Un coup avec Point gagnant compte une seule fois.',
    )
    row('Points gagnants', winners, 'Combinaisons gagnantes non contrées et Smash gagnant')
    row('Smashs décisifs', smashes, 'Smashs ayant remporté l’échange, avec ou sans bonus')
    row('Challenges réussis', outs, 'Challenge OUT, et Challenge quand l’arbitre annonce OUT')
    row('Fautes de service', faults, 'Fautes commises au service')
    record.innerHTML = `Plus long échange · <b>${longest} coup${longest > 1 ? 's' : ''}</b>`
  }
  for (let i = 0; i <= breakdown.length; i++) {
    const tab = document.createElement('button')
    tab.textContent = i ? 'Set ' + i : 'Match'
    tab.onclick = () => show(i)
    tabs.append(tab)
  }
  show(0)
  score.after(setTable(names, stats.sets), strip, tabs, rows, record)
}

export function revealPoint(modal, summary, names, scores, winner, animate, stats) {
  const box = modal.querySelector('.paperBox')
  const cards = document.createElement('div')
  cards.id = 'pointCards'
  cards.setAttribute('role', 'img')
  cards.setAttribute('aria-label', summary.title)
  cards.classList.toggle('combination', summary.ids.length === 2)
  for (const [i, id] of summary.ids.entries()) {
    if (i) {
      const plus = document.createElement('span')
      plus.textContent = '+'
      cards.append(plus)
    }
    const card = document.createElement('div')
    card.className = 'decisive'
    card.innerHTML = '<svg viewBox="0 0 360 520" aria-hidden="true"><use href="#face-' + id + '"/></svg>'
    cards.append(card)
  }
  box.prepend(cards)
  const content = modal.querySelector('#content')
  const result = document.createElement('div')
  result.className = 'pointScore'
  names.forEach((name, side) => {
    const column = document.createElement('div')
    if (side === winner) column.className = 'winner'
    const score = document.createElement('strong')
    score.textContent = scores[side]
    column.append(name, score)
    result.append(column)
  })
  const info = document.createElement('div')
  info.className = 'pointInfo'
  const title = document.createElement('strong')
  title.textContent = summary.title
  const detail = document.createElement('p')
  detail.textContent = summary.detail
  info.append(title, detail)
  content.prepend(result, info)
  if (stats) finalScore(stats, names, result, cards, info)
  if (!animate || !cards.animate) return

  // Project each face from its last position on the table into its final slot.
  // The match timeline controls how long the result stays on screen.
  for (const [i, card] of cards.querySelectorAll('.decisive').entries()) {
    const source = document.getElementById(i ? 'bonusCard' : 'playedCard')
    const from = source.getBoundingClientRect()
    const to = card.getBoundingClientRect()
    const dx = from.x + from.width / 2 - to.x - to.width / 2
    const dy = from.y + from.height / 2 - to.y - to.height / 2
    const scale = from.height / to.height
    const angle = i ? 8 : -3.5
    card.animate(
      [
        { transform: `translate(${dx}px,${dy}px) rotate(${angle}deg) scale(${scale})` },
        {
          transform: `translate(${dx * 0.35}px,${dy * 0.4 - Math.min(60, to.height * 0.14)}px) rotate(${angle * 1.6}deg) scale(${0.74 + 0.26 * scale})`,
          offset: 0.52,
        },
        { transform: 'translateY(-3px) scale(1.025)', offset: 0.86 },
        { transform: 'none' },
      ],
      { duration: 720, delay: 110 * i, fill: 'backwards', easing: 'cubic-bezier(.27,.08,.23,1)' },
    )
  }
  const both = summary.ids.length === 2
  const appear = { delay: both ? 420 : 310, duration: 320, fill: 'backwards', easing: 'ease-out' }
  box.querySelector('section').animate(
    [
      { opacity: 0, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'none' },
    ],
    appear,
  )
  cards.querySelector('span')?.animate([{ opacity: 0 }, { opacity: 1 }], appear)
  if (stats) {
    info.animate([{ opacity: 0 }, { opacity: 1 }], { ...appear, delay: appear.delay + 210 })
    content
      .querySelector('.pointStrip')
      .animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
        ...appear,
        delay: appear.delay + 360,
        duration: 530,
      })
  }
  // A Let has no winner to highlight.
  result.querySelector('.winner strong')?.animate(
    [
      { transform: 'translateY(10px) scale(.8)', opacity: 0 },
      { transform: 'scale(1.14)', opacity: 1, offset: 0.6 },
      { transform: 'none', opacity: 1 },
    ],
    { delay: both ? 760 : 640, duration: 330, fill: 'backwards', easing: 'ease-out' },
  )
}
