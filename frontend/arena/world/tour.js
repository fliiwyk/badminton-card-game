import { stops, townIndex } from './stops'
import { circuit } from '../career'
import { levels } from '../../src/game/opponent'
import { icon } from '../home'
import './tour.css'

export function openTour({ records, back, play, reduced, city = -1, hasSave = false }) {
  const dialog = document.createElement('dialog')
  dialog.id = 'tour'
  dialog.setAttribute('aria-label', 'Carte du monde · Carrière')
  const current = Math.min(records.length, stops.length - 1)
  dialog.innerHTML = `
 <div class="tourGrid">
 <div class="tourTop">
  <button class="tourReturn">${icon('next')} Solo</button>
  <div class="tourView" role="group" aria-label="Vue de la carte">
   <button>${icon('online')}Monde</button><button><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M2 21H22M4 20V10L9 5L14 10V20M14 13L20 9V20M8 21V15H11V21M9 10V12"/></svg>Ville</button>
  </div>
  <div class="tourCount"><b>${records.length} / ${stops.length}</b> <span>titres</span></div>
 </div>
 <div class="tourList">
   <div class="tourKicker">BADMINTON<span>CARD</span></div>
   <h2>WORLD <em>TOUR</em></h2>
   <nav aria-label="Étapes de la carrière"></nav>
 </div>
 <div class="tourStage">
   <div class="tourScene">
     <canvas tabindex="0" aria-label="Carte interactive. Faites glisser ou utilisez les flèches pour tourner. Plus et moins pour zoomer."></canvas>
     <div class="tourPins"></div>
   </div>
   <div class="tourCamera">
    <button aria-label="Zoom avant">+</button>
    <button aria-label="Zoom arrière">−</button>
    <button title="Recentrer" aria-label="Recentrer">${icon('target')}</button>
   </div>
 </div>
 <section class="tourEvent" aria-live="polite">
   <div class="tourInfo"><div class="tourPlace"></div><h3></h3><div class="tourLevel"></div></div>
   <button class="tourPlay"></button>
 </section>
 </div>`
  const get = (s) => dialog.querySelector(s)
  const nav = get('nav'),
    pins = get('.tourPins'),
    cta = get('.tourPlay')
  let selected = city >= 0 ? city : current,
    local = city >= 0,
    scene
  function deepLink() {
    const index = townIndex(location.hash)
    if (index >= 0) select(index, true)
    else if (location.hash === '#monde') select(current)
  }
  window.addEventListener('hashchange', deepLink)
  const buttons = [],
    places = []
  function close() {
    window.removeEventListener('hashchange', deepLink)
    scene?.dispose()
    dialog.close()
    dialog.remove()
    if (location.hash === '#monde' || townIndex(location.hash) >= 0)
      history.replaceState(null, '', location.pathname + location.search)
  }
  function exit() {
    close()
    back()
  }
  const views = Array.from(dialog.querySelectorAll('.tourView button'))
  function arrived(index) {
    if (local && selected === index && index <= records.length) cta.disabled = false
  }
  function select(i, localView = false) {
    const entering = localView && (!local || selected !== i)
    delete cta.dataset.confirmed
    selected = i
    local = localView
    const event = circuit[i],
      stop = stops[i],
      locked = i > records.length,
      done = i < records.length
    dialog.dataset.scene = local ? 'town' : 'world'
    const hash = local ? '#' + stop.slug : '#monde'
    if (
      location.protocol !== 'file:' &&
      location.hash !== hash &&
      (!location.hash || location.hash === '#monde' || townIndex(location.hash) >= 0)
    )
      history.replaceState(null, '', hash)
    views[1].title = 'Visiter ' + stop.city
    views[0].setAttribute('aria-pressed', String(!local))
    views[1].setAttribute('aria-pressed', String(local))
    buttons.forEach((b, j) => {
      b.setAttribute('aria-pressed', String(i === j))
      places[j].classList.toggle('chosen', i === j)
    })
    if (nav.scrollWidth > nav.clientWidth)
      nav.scrollLeft = buttons[i].offsetLeft - (nav.clientWidth - buttons[i].offsetWidth) / 2
    if (!local) {
      get('.tourPlace').textContent = 'Étape ' + (i + 1) + ' sur ' + stops.length
      get('h3').textContent = stop.city
      get('.tourLevel').textContent = stop.area
      cta.disabled = false
      cta.textContent = 'Entrer'
      cta.title = 'Visiter ' + stop.city
    } else {
      get('.tourPlace').textContent = stop.city + ' · ' + stop.area
      get('h3').textContent = event.title
      get('.tourLevel').textContent = locked
        ? 'Gagnez à ' + stops[i - 1].city + ' pour débloquer ce tournoi.'
        : levels[event.level].name + ' · ' + event.goal + ' points · Deux sets gagnants'
      // The button stays under the pointer. A second tap during the approach
      // must not accidentally start the toss or replace a suspended match.
      cta.disabled = locked || ((entering || !scene) && !dialog.classList.contains('noWebGL'))
      cta.innerHTML = locked ? icon('lock') + 'Verrouillé' : (done ? 'Rejouer' : 'Jouer') + icon('play')
      cta.title = !locked && hasSave ? 'Un nouveau match remplacera la partie locale en pause.' : ''
    }
    scene?.focus(selected, local)
  }
  stops.forEach(({ city }, i) => {
    const done = i < records.length,
      locked = i > records.length
    const option = document.createElement('button')
    option.className = done ? 'won' : locked ? 'locked' : 'available'
    option.innerHTML = `<i>${done ? '✓' : String(i + 1).padStart(2, '0')}</i><span><b>${city}</b><small>${circuit[i].rank === 'Pamiers' ? 'Club' : circuit[i].rank}</small></span><strong>${locked ? icon('lock') : done ? '2 – ' + records[i] : icon('next')}</strong>`
    option.onclick = () => select(i, local || selected === i)
    buttons.push(option)
    nav.append(option)
    const pin = document.createElement('button')
    pin.className = 'worldPin' + (locked ? ' locked' : '')
    pin.setAttribute('aria-label', 'Visiter ' + city)
    pin.innerHTML = `<span>${city}${icon('next')}</span><b>${locked ? icon('lock') : done ? '✓' : '<svg class="tourBird" viewBox="-45 -45 90 90"><use href="#nacre" transform="rotate(42)"/></svg>'}</b>`
    pin.hidden = true
    pin.onclick = () => select(i, true)
    places.push(pin)
    pins.append(pin)
  })
  views[0].onclick = () => select(selected)
  views[1].onclick = () => select(selected, true)
  const controls = dialog.querySelectorAll('.tourCamera button')
  controls[0].onclick = () => scene?.changeZoom(1.2)
  controls[1].onclick = () => scene?.changeZoom(1 / 1.2)
  controls[2].onclick = () => scene?.focus(selected, local)
  dialog.oncancel = (e) => {
    e.preventDefault()
    exit()
  }
  get('.tourReturn').onclick = exit
  cta.onclick = () => {
    if (!local) return select(selected, true)
    if (selected > records.length) return
    if (hasSave && !cta.dataset.confirmed) {
      cta.dataset.confirmed = 'true'
      cta.textContent = 'Remplacer la partie ?'
      return
    }
    // Keep the map and its selection if the player cancels the toss.
    play(selected, close)
  }
  document.body.append(dialog)
  dialog.showModal()
  dialog.focus({ preventScroll: true })
  select(selected, local)
  import('./viewer')
    .then(({ viewer }) => {
      if (!dialog.open) return
      scene = viewer(get('.tourScene'), places, reduced, arrived)
      scene.focus(selected, local)
    })
    .catch((error) => {
      console.warn('Vue 3D indisponible', error)
      if (!dialog.open) return
      dialog.classList.add('noWebGL')
      arrived(selected)
      const info = document.createElement('p')
      info.textContent = 'La 3D est indisponible sur cet appareil. Les tournois restent accessibles depuis la liste.'
      get('.tourScene').append(info)
    })
}
