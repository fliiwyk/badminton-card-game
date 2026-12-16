import './chat.css'

// The match owns the polling clock. Sending a message never submits a move.
export function matchChat(send) {
  const help = document.getElementById('info')
  help.insertAdjacentHTML(
    'afterend',
    `
    <g id="chatSwitch" class="button" transform="translate(1296 39)" role="button"
       tabindex="0" aria-label="Chat du match" aria-controls="duelChat" aria-expanded="false" style="display:none">
      <rect x="-18" y="-30" width="130" height="60" rx="8" fill="transparent"/>
      <path d="M4 -12H24Q29 -12 29 -7V4Q29 9 24 9H12L4 15V9Q0 9 0 4V-7Q0 -12 4 -12Z M7 -4H22M7 2H16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
      <text x="40" y="7" font-weight="700">Chat</text>
      <circle cx="27" cy="-10" r="7" fill="#ffb05e" stroke="#181224" stroke-width="2" visibility="hidden"/>
    </g>`,
  )
  const trigger = document.getElementById('chatSwitch')
  const badge = trigger.querySelector('circle')
  const box = document.createElement('aside')
  box.id = 'duelChat'
  box.hidden = true
  box.setAttribute('aria-label', 'Chat du match')
  box.innerHTML = `
    <header><strong></strong><button class="silence" aria-pressed="false">Masquer</button><button class="chatClose" aria-label="Fermer le chat">×</button></header>
    <div class="chatLog" role="log" aria-live="polite"></div>
    <div class="chatQuick"><button>Bien joué !</button><button>Merci !</button><button>Quel échange !</button></div>
    <form><input type="text" placeholder="Votre message" maxlength="160" autocomplete="off" aria-label="Votre message" required>
    <button aria-label="Envoyer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 4L21 12L3 20L6 12ZM6 12H20"/></svg></button></form>
    <small role="status"></small>`
  document.body.append(box)
  const log = box.querySelector('.chatLog'),
    input = box.querySelector('input'),
    note = box.querySelector('small'),
    mute = box.querySelector('.silence')
  let me,
    rival,
    messages = [],
    last = 0,
    muted = false,
    busy = false,
    version = 0
  function render() {
    log.replaceChildren()
    if (muted || !messages.length) {
      const empty = document.createElement('p')
      empty.textContent = muted
        ? 'Discussion masquée pour ce match.'
        : 'Seuls les deux joueurs voient cette discussion.'
      log.append(empty)
    } else
      for (const message of messages) {
        const line = document.createElement('div')
        line.className = message.seat === me ? 'mine' : 'theirs'
        line.textContent = message.text
        line.setAttribute('aria-label', (message.seat === me ? 'Vous' : rival) + ' · ' + message.text)
        log.append(line)
      }
    log.scrollTop = log.scrollHeight
  }
  function toggle(open) {
    box.hidden = !open
    trigger.setAttribute('aria-expanded', String(open))
    if (open) {
      badge.setAttribute('visibility', 'hidden')
      render()
      if (!muted && matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true })
    }
  }
  trigger.onclick = () => toggle(box.hidden)
  trigger.onkeydown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      toggle(box.hidden)
    }
  }
  box.querySelector('.chatClose').onclick = () => toggle(false)
  box.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      toggle(false)
      trigger.focus()
    }
  }
  document.addEventListener('pointerdown', (e) => {
    if (!box.hidden && !box.contains(e.target) && !trigger.contains(e.target)) toggle(false)
  })
  function silence(value) {
    muted = value
    mute.textContent = muted ? 'Afficher' : 'Masquer'
    mute.setAttribute('aria-pressed', String(muted))
    box.classList.toggle('muted', muted)
    render()
  }
  mute.onclick = () => silence(!muted)
  async function post(text, typed) {
    if (!text.trim() || busy || muted) return
    const id = version
    busy = true
    note.textContent = ''
    try {
      await send(text)
      if (id === version && typed && input.value === text) input.value = ''
    } catch (error) {
      if (id === version) note.textContent = error.message
    } finally {
      if (id === version) busy = false
    }
  }
  box.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    post(input.value, true)
  }
  for (const button of box.querySelectorAll('.chatQuick button'))
    button.onclick = () => post(button.textContent, false)
  return {
    start(room) {
      me = room.seat
      rival = me ? room.host : room.guest
      box.querySelector('strong').textContent = rival
      help.style.display = 'none'
      trigger.style.display = ''
    },
    update(chat) {
      const newest = chat?.at(-1)?.id
      if (!newest || newest <= last) return
      if (box.hidden && !muted && chat.some((m) => m.id > last && m.seat !== me))
        badge.setAttribute('visibility', 'visible')
      messages = chat
      last = newest
      if (!box.hidden) render()
    },
    reset() {
      version++
      toggle(false)
      input.value = note.textContent = ''
      help.style.display = ''
      trigger.style.display = 'none'
      badge.setAttribute('visibility', 'hidden')
      messages = []
      last = 0
      busy = false
      silence(false)
    },
  }
}
