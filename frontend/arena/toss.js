import { contact, diameter, drawFace, launch, settled, tossPose } from './toss-scene.js'
import { mint, paintToken } from './token.js'
import './toss.css'

const colors = ['Violet', 'Orange']

// Keep the format picker underneath. Cancelling before the flip also keeps
// any suspended game and its difficulty completely intact.
export function firstService({ duo, reduced, cue, online, choose, leave }, begin) {
  const panel = document.createElement('dialog')
  panel.id = 'toss'
  panel.setAttribute('aria-labelledby', 'tossTitle')
  panel.setAttribute('aria-describedby', 'tossHint')
  panel.innerHTML = `
    <button class="leaveToss" aria-label="Retour">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
    </button>
    <div class="tossTitle" role="status" aria-atomic="true">
      <div>Tirage au sort</div>
      <h2 id="tossTitle">Qui sert en premier ?</h2>
      <p id="tossHint"></p>
    </div>
    <div class="tokens"></div>
    <div class="tossReadout"></div>`
  const title = panel.querySelector('h2')
  const hint = panel.querySelector('p')
  const back = panel.querySelector('.leaveToss')
  const tray = panel.querySelector('.tokens')
  const label = panel.querySelector('.tossReadout')
  hint.textContent = duo
    ? 'Joueur 1, choisissez une couleur. Si elle sort, vous servez.'
    : 'Choisissez une couleur. Si elle sort, vous servez.'
  const faces = colors.map((_, side) => mint(side))
  const buttons = colors.map((name, side) => {
    const button = document.createElement('button')
    button.className = 'tokenPick'
    button.dataset.side = side
    button.innerHTML = '<i></i><canvas width="640" height="640" aria-hidden="true"></canvas><span></span>'
    button.querySelector('span').textContent = name
    button.setAttribute('aria-label', name + (side ? ' · Raquette' : ' · Volant'))
    paintToken(button.querySelector('canvas'), faces, tossPose(0, side, side))
    button.onclick = async () => {
      if (!online) return toss(side)
      for (const b of buttons) b.disabled = true
      await choose(side)
      if (!panel.dataset.state && panel.open) for (const b of buttons) b.disabled = false
    }
    tray.append(button)
    return button
  })
  document.body.append(panel)
  panel.showModal()
  panel.focus({ preventScroll: true })
  function close() {
    panel.close()
    panel.remove()
  }
  back.onclick = close
  panel.oncancel = (e) => {
    e.preventDefault()
    if (!online && !panel.dataset.state) close()
  }

  if (online) {
    const rival = online.seat ? online.host : online.guest
    const picking = online.picker === online.seat
    title.textContent = picking ? 'Choisissez votre couleur' : rival + ' choisit sa couleur'
    hint.textContent = picking
      ? rival + ' recevra l’autre couleur. La face tirée donne le service.'
      : 'Vous recevrez l’autre couleur. La face tirée donne le service.'
    if (!picking) for (const button of buttons) button.disabled = true
    panel.classList.toggle('awaitColor', !picking)
    back.setAttribute('aria-label', 'Quitter le match')
    back.onclick = () => {
      back.textContent = 'Confirmer le départ'
      back.onclick = leave
    }
    return {
      close,
      reveal(result) {
        online = result
        panel.classList.remove('awaitColor')
        toss(result.choice)
      },
    }
  }

  function toss(choice) {
    if (panel.dataset.state) return
    const { face, server } = online ? { face: online.face, server: online.game.server } : drawFace(choice)
    panel.dataset.state = 'air'
    back.hidden = true
    for (const button of buttons) button.disabled = true
    panel.focus({ preventScroll: true })
    const picked = buttons[choice]
    picked.classList.add('picked')
    const coin = picked.querySelector('canvas')
    const shadow = picked.querySelector('i')
    label.textContent = online
      ? 'Vous · ' +
        colors[online.picker === online.seat ? choice : 1 - choice] +
        '   /   ' +
        (online.seat ? online.host : online.guest) +
        ' · ' +
        colors[online.picker === online.seat ? 1 - choice : choice]
      : (duo ? 'Joueur 1' : 'Votre choix') + ' · ' + colors[choice]
    let elapsed = reduced ? settled : 0
    let previous = performance.now()
    const sounds = [
      [launch, 'flip'],
      [contact, 'land'],
      [contact + 0.13, 'rock'],
    ]
    function frame(now) {
      if (!panel.open) return
      // Preserve the reveal if the player switches tabs mid-toss.
      const dt = document.hidden ? 0 : Math.min(0.08, (now - previous) / 1000)
      previous = now
      elapsed += Math.max(dt, 0)
      if (!reduced && sounds.length && elapsed >= sounds[0][0]) cue(sounds.shift()[1])
      if (panel.dataset.state === 'air') {
        const pose = tossPose(elapsed, choice, face)
        const x = 100 * (pose.x / diameter + (choice ? -0.64 : 0.64))
        paintToken(coin, faces, pose)
        coin.style.transform = `translate3d(${x}%, ${(100 * pose.y) / diameter}%, 0) scale(${pose.zoom})`
        shadow.style.transform = `translateX(${x}%) scale(${pose.zoom + pose.lift / diameter})`
        shadow.style.opacity = Math.max(0.14, 1 - pose.lift / diameter)
        if (elapsed >= settled) {
          const serving = duo
            ? 'Le joueur ' + (server + 1) + ' sert'
            : server
              ? 'L’ordinateur sert'
              : 'Vous servez !'
          title.textContent = serving
          hint.textContent = duo
            ? 'Le joueur ' + (2 - server) + ' reçoit le service.'
            : server
              ? 'À vous de jouer le retour.'
              : 'L’ordinateur joue le retour.'
          if (online) {
            const rival = online.seat ? online.host : online.guest
            title.textContent = server ? rival + ' sert' : 'Vous servez !'
            hint.textContent = server ? 'À vous de jouer le retour.' : rival + ' joue le retour.'
          }
          label.textContent = colors[face]
          label.dataset.side = face
          panel.dataset.state = 'result'
          if (reduced) cue('land')
        }
      }
      if (elapsed < settled + 1.8) requestAnimationFrame(frame)
      else {
        close()
        begin(server, online)
      }
    }
    frame(previous)
  }
}
