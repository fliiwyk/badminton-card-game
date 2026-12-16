const icons = {
  online: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',
  clock: '<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4M12 2v3M18 7l2-2M12 9v5l3 2"/>',
  cards:
    '<path d="M7 16 4 15a2 2 0 0 1-1.3-2.5l3-9A2 2 0 0 1 8.3 2L15 4"/><rect x="8" y="6" width="13" height="16" rx="2.5"/><path d="m14.5 10 3 4-3 4-3-4z"/>',
  book: '<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16"/>',
  volume: '<path d="M2 9h4l5-5v16l-5-5H2ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',
  mute: '<path d="M2 9h4l5-5v16l-5-5H2ZM16 9l6 6m-6 0 6-6"/>',
  gear: '<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.2-1.2 2.5 3.8-1.8 1.8.2 2.3 2 1.7-1.9 4.1-2.5-.3-1.7 1.3-.1 2.4-4.4.9-1.2-2.3-2.1-.7-2 1.1-3.1-3.5L4 14.5l-.5-2.1-2-1.5 1.4-4.1 2.6.1 1.7-1.5-.1-2.1z"/>',
  play: '<path fill="currentColor" stroke="none" d="M5 4.3Q5 .9 8.1 2.7l13.1 7.6q2.8 1.7 0 3.4L8 21.3Q5 23 5 19.7Z"/>',
  resume: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2"/>',
  duo: '<circle cx="9" cy="8" r="3.8"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4.4a3.8 3.8 0 0 1 0 7.2M18 14a5 5 0 0 1 4 5v2"/>',
  target: '<path d="M20.7 10a9 9 0 1 1-7-7M16.5 11a5 5 0 1 1-4-4M12 12l5-5m0 0V4l4-3v3h3l-4 3z"/>',
  next: '<path d="m9 5 7 7-7 7" stroke-width="2.4"/>',
  envelope: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
}
export function icon(name) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[name] +
    '</svg>'
  )
}
export function decorateHome() {
  for (const el of document.querySelectorAll('i[data-icon]')) el.innerHTML = icon(el.dataset.icon)
  const home = document.getElementById('home')
  const fan = home.querySelector('.fan')
  let frame = 0,
    x = 0,
    y = 0
  function tilt() {
    frame = 0
    fan.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 4}deg)`
    // The shine layer spans 2.5 card widths. Slide its fixed gradient.
    fan.style.setProperty('--shine-offset', (x * 64 - 8) * 0.73 + '%')
  }
  document.addEventListener('visibilitychange', () => home.classList.toggle('hiddenTab', document.hidden))
  home.addEventListener('pointerleave', () => {
    x = y = 0
    if (!frame) frame = requestAnimationFrame(tilt)
  })
  home.addEventListener('pointermove', (ev) => {
    if (ev.pointerType !== 'mouse' || document.body.classList.contains('still') || home.hidden) return
    x = ev.clientX / innerWidth - 0.5
    y = ev.clientY / innerHeight - 0.5
    if (!frame) frame = requestAnimationFrame(tilt)
  })
}
