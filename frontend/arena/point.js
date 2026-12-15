import { shotName } from '../src/game/labels'

// The public top card remains the scoring stroke even if the rally ends on a draw.
// OUT, on the other hand, is itself the last card. Its target is in the public log.
export function describePoint(game, names) {
  const { top, server, history } = game
  const subject = (name) => (name === 'Ordinateur' ? 'L’ordinateur' : name)
  const loser = subject(names[1 - server])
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
    case 'serveOut':
      return single('Le service adverse est déclaré faute. Le point revient au réceptionneur.')
    case 'winningSmash':
      return single(
        (previousName ? 'Après « ' + previousName + ' », cette' : 'Cette') +
          ' carte spéciale donne immédiatement le point.',
      )
    default:
      if (game.draws === 3)
        return single(loser + (you ? ' n’avez' : ' n’a') + ' trouvé aucun retour en trois pioches.')
      if (!game.deck.length) return single('La pioche est vide et aucun retour n’est possible.')
      return single(loser + (you ? ' avez' : ' a') + ' dix cartes en main et aucun retour possible.')
  }
}

export function revealPoint(modal, summary, names, scores, winner, animate) {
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
  if (!animate || !cards.animate) return

  // Project each face from its last position on the table into its final slot.
  // Animations affect the presentation only. The result always waits for input.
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
  result.querySelector('.winner strong').animate(
    [
      { transform: 'translateY(10px) scale(.8)', opacity: 0 },
      { transform: 'scale(1.14)', opacity: 1, offset: 0.6 },
      { transform: 'none', opacity: 1 },
    ],
    { delay: both ? 760 : 640, duration: 330, fill: 'backwards', easing: 'ease-out' },
  )
}
