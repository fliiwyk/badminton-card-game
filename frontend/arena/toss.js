import { contact, diameter, drawFace, launch, settled, tossPose } from './toss-scene.js'
import { mint, paintToken } from './token.js'
import './toss.css'

const colors = ['Violet', 'Orange']

// Keep the format picker underneath. Cancelling before the flip also keeps
// any suspended game and its difficulty completely intact.
export function firstService({ duo, reduced, cue, online }, begin) {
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
    button.onclick = () => toss(side)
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
    if (!panel.dataset.state) close()
  }

  if (online) {
    hint.textContent = online.host + ' a choisi la face ' + colors[online.choice].toLowerCase() + '.'
    toss(online.choice)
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
    label.textContent = (online ? online.host : duo ? 'Joueur 1' : 'Votre choix') + ' · ' + colors[choice]
    let elapsed = reduced ? settled : 0
    let previous = performance.now()
    const sounds = [
      [launch, 'flip'],
      [contact, 'land'],
      [contact + 0.13, 'rock'],
    ]
    function frame(now) {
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
        begin(server)
      }
    }
    frame(previous)
  }
}
