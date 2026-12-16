import ident from './media/intro.mp4?url'
import cover from './media/intro-cover.webp?url'
import { icon } from './home'
import './premiere.css'

const opening = 'bc-opening-premier-vol'
export function seen(gift) {
  try {
    return sessionStorage.getItem(gift ? 'bc-unwrapped' : opening) === '1'
  } catch {
    return false
  }
}

// The public movie is a cacheable asset. The second movie is only supplied
// by the local gift packager. Both can run without creating a WebGL context.
export function premiere({ gift = null, audible, manual = false, onGesture, onPlaying, finish }) {
  if (document.querySelector('#premiere')) return
  const screen = document.createElement('dialog')
  screen.id = 'premiere'
  screen.setAttribute('aria-label', gift?.title || 'Ouverture de BadmintonCard')
  screen.innerHTML = `
    <div class="filmFrame">
      <video playsinline disablepictureinpicture preload="none"></video>
      <section class="filmNote" hidden><h2></h2><p></p><strong></strong></section>
    </div>
    <div class="filmCover" hidden><button class="launchFilm"></button></div>
    <div class="projectionTools">
      <button class="projectionSound"></button>
      <button class="skipFilm">Passer ${icon('next')}</button>
    </div>`
  const get = (s) => screen.querySelector(s)
  const video = get('video'),
    start = get('.filmCover'),
    launch = get('.launchFilm'),
    note = get('.filmNote'),
    skip = get('.skipFilm'),
    sound = get('.projectionSound')
  let timer = 0,
    closing = false,
    stationary = false
  function leave() {
    if (closing) return
    closing = true
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', visibility)
    window.removeEventListener('hashchange', leave)
    video.pause()
    video.removeAttribute('src')
    video.load()
    screen.close()
    screen.remove()
    try {
      sessionStorage.setItem(gift ? 'bc-unwrapped' : opening, '1')
    } catch {
      /* The menu also works without storage. */
    }
    if (location.hash === '#intro') history.replaceState(null, '', location.pathname + location.search)
    finish()
  }
  function showLetter() {
    if (!gift || !note.hidden) return
    note.hidden = false
    screen.classList.add('reading')
    skip.textContent = 'Découvrir le jeu'
  }
  function fallback() {
    if (closing || stationary) return
    if (!gift) return leave()
    stationary = true
    clearTimeout(timer)
    video.pause()
    video.removeAttribute('src')
    video.poster = gift.end
    sound.hidden = true
    showLetter()
  }
  function visibility() {
    if (stationary || closing || !start.hidden) return
    if (document.hidden) {
      clearTimeout(timer)
      video.pause()
    } else video.play().catch(fallback)
  }
  function soundIcon() {
    sound.setAttribute('aria-label', video.muted ? 'Activer le son du film' : 'Couper le son du film')
    sound.innerHTML = icon(video.muted ? 'mute' : 'volume')
  }
  function watch() {
    if (!closing && !stationary && !document.hidden) {
      clearTimeout(timer)
      timer = setTimeout(fallback, gift ? 5000 : 3000)
    }
  }
  function play() {
    start.hidden = true
    sound.hidden = false
    video.muted = !audible
    video.src = gift?.movie || ident
    soundIcon()
    watch()
    video.play().catch(() => {
      if (closing || stationary || document.hidden) return
      video.muted = true
      soundIcon()
      video.play().catch(fallback)
    })
  }
  if (gift) {
    start.classList.add('wrapGift')
    const heading = document.createElement('h2')
    start.prepend(heading)
    heading.textContent = note.querySelector('h2').textContent = gift.title
    note.querySelector('p').textContent = gift.message
    note.querySelector('strong').textContent = gift.signoff || ''
    start.style.backgroundImage = 'url("' + gift.cover + '")'
    launch.classList.add('openGift')
    launch.textContent = 'Ouvrir le cadeau'
  } else if (!manual) {
    start.classList.add('arenaCover')
    start.style.backgroundImage = 'url("' + cover + '")'
    launch.innerHTML = icon('play') + 'Entrer dans l’arène'
  }
  // The same gesture authorizes the film and the Web Audio context on Safari.
  if (onGesture) screen.addEventListener('click', onGesture, { capture: true, once: true })
  if (onPlaying) video.addEventListener('playing', onPlaying, { once: true })
  start.hidden = manual
  sound.hidden = !manual
  launch.onclick = play
  video.ontimeupdate = () => {
    if (gift && video.currentTime >= 9.64) showLetter()
    watch()
  }
  video.onended = leave
  video.onerror = fallback
  sound.onclick = () => {
    video.muted = !video.muted
    soundIcon()
  }
  screen.oncancel = (e) => {
    e.preventDefault()
    leave()
  }
  skip.onclick = leave
  screen.onkeydown = (e) => {
    if (e.key === ' ' && !e.target.matches('button')) {
      e.preventDefault()
      leave()
    }
  }
  document.body.append(screen)
  screen.showModal()
  screen.focus({ preventScroll: true })
  document.addEventListener('visibilitychange', visibility)
  window.addEventListener('hashchange', leave)
  if (manual) play()
  else launch.focus({ preventScroll: true })
}
