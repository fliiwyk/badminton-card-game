// The match starts when the player says so. The button sits in the round base
// of the first server and shrinks back into it as the shuttle leaves.
export function createKickoff(stage, begin) {
  const button = document.createElement('button')
  button.id = 'kickoff'
  button.type = 'button'
  button.textContent = 'Jouer'
  button.onclick = begin
  stage.append(button)

  // Follow the base on the court through every layout. Keep a comfortable
  // target on a phone, where the base itself is only a few pixels wide.
  function place(server) {
    const base = document.getElementById('origin').lastElementChild.getBoundingClientRect()
    const frame = stage.getBoundingClientRect()
    button.dataset.side = server
    button.style.left = base.x + base.width / 2 - frame.x + 'px'
    button.style.top = base.y + base.height / 2 - frame.y + 'px'
    button.style.setProperty('--size', kickoffSize(base.width) + 'px')
  }
  return { place, focus: () => button.focus({ preventScroll: true }) }
}

export function kickoffSize(base) {
  return Math.max(68, Math.min(132, base * 4))
}

// Later sets, replayed rallies and training go straight to the service.
export function opensMatch(game, training) {
  return !training && game.phase === 'rally' && game.history.length === 1
}
