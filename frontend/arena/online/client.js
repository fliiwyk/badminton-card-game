import { matchChat } from './chat'
import { icon } from '../home'
import { formats } from '../../src/game/engine'
import './lobby.css'

const group = (code) => code.match(/.{1,4}/g).join(' ')
const clean = (code) => code.trim().toUpperCase().replace(/[\s-]/g, '')
const secret = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(32)), (n) => n.toString(16).padStart(2, '0')).join('')

function save(key, value) {
  try {
    if (value) sessionStorage.setItem(key, JSON.stringify(value))
    else sessionStorage.removeItem(key)
  } catch {
    /* The current page still holds the seat. */
  }
}
function read(key) {
  try {
    return JSON.parse(sessionStorage.getItem(key))
  } catch {
    return null
  }
}

async function request(op, body = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 9500)
  try {
    const response = await fetch('/api/duel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({ op, protocol: 2, ...body }),
      signal: controller.signal,
    })
    const data = await response.json()
    if (!response.ok) throw Object.assign(new Error(data.error), { status: response.status })
    return data
  } catch (error) {
    if (error.status) throw error
    throw new Error('Connexion au salon impossible. Réessayez dans un instant.')
  } finally {
    clearTimeout(timer)
  }
}

export function onlineClub(hooks) {
  const dialog = document.createElement('dialog')
  dialog.id = 'club'
  dialog.setAttribute('aria-labelledby', 'clubTitle')
  dialog.innerHTML = `
    <div class="clubTop">
      <div class="clubMark">${icon('online')}</div><h2 id="clubTitle">Jouer en ligne</h2>
      <button class="clubClose" aria-label="Fermer">×</button>
    </div>
    <div class="clubBody">
      <form class="clubSetup">
        <label class="clubName">Votre pseudo
          <input id="clubNick" autocomplete="nickname" maxlength="12" required placeholder="Ex. Camille">
        </label>
        <div class="clubTabs">
          <button type="button" class="tabCreate" aria-pressed="true">Créer</button>
          <button type="button" class="tabJoin" aria-pressed="false">Rejoindre</button>
        </div>
        <div class="clubCreate">
          <h3>Créer un match</h3>
          <fieldset><legend>Visibilité</legend><div class="options">
            <label><input type="radio" name="privacy" value="private" checked><span>${icon('lock')}Privé</span></label>
            <label><input type="radio" name="privacy" value="public"><span>${icon('online')}Public</span></label>
          </div></fieldset>
          <p class="visibilityNote"></p>
          <fieldset><legend>Points par set</legend><div class="options">
            ${formats.map((n) => '<label><input type="radio" name="goal" value="' + n + '" ' + (n === formats[0] ? 'checked' : '') + '><span>' + n + '</span></label>').join('')}
          </div></fieldset>
          <button type="submit" class="clubPrimary" id="createRoom">Créer le match ${icon('next')}</button>
        </div>
      </form>
      <section class="clubBrowser">
        <form class="clubCode"><label for="roomCode">Avec une invitation</label>
          <div><input id="roomCode" autocomplete="off" autocapitalize="characters" spellcheck="false" required placeholder="Code ou lien du match">
          <button type="submit">Rejoindre</button></div>
        </form>
        <div class="clubBar"><h3>Matchs publics</h3>
          <button class="refresh" title="Actualiser" aria-label="Actualiser les matchs">${icon('resume')}</button>
        </div>
        <div class="clubList"></div>
      </section>
      <form class="clubInvite">
        <div class="clubPict"><svg viewBox="-45 -45 90 90"><use href="#nacre"/></svg></div>
        <h3>Invitation reçue</h3><span></span>
        <button class="clubPrimary" type="submit">Rejoindre le match</button>
        <button class="allRooms" type="button">Voir tous les matchs</button>
      </form>
      <div class="clubWait">
        <div class="clubPict"><svg viewBox="-45 -45 90 90"><use href="#nacre"/></svg></div>
        <h3>En attente d’un adversaire</h3><p class="clubDetails"></p>
        <p class="codeLabel">Code du match</p><strong class="shareCode"></strong>
        <div class="actions">
          <button class="clubPrimary share">Copier le lien</button>
          <button class="copyCode">Copier le code</button>
        </div>
        <input aria-label="Lien à partager" class="linkBackup" readonly hidden>
        <p class="clubHelp"></p>
        <button class="cancelRoom">Annuler le match</button>
      </div>
    </div>
    <p class="clubFeedback" role="status"></p>`
  document.body.append(dialog)
  const find = (s) => dialog.querySelector(s)
  const form = find('.clubSetup')
  const nick = find('#clubNick')
  const field = find('#roomCode')
  const feedback = find('.clubFeedback')
  const list = find('.clubList')
  const toast = document.createElement('div')
  toast.id = 'clubNotice'
  toast.setAttribute('role', 'status')
  document.body.append(toast)
  const chat = matchChat(async (text) => {
    if (!session || !room?.game) return
    const current = session
    try {
      const result = await request('chat', { ...current, text })
      if (session === current) chat.update(result.chat)
    } catch (error) {
      if (session !== current) return
      if (error.status === 410 || error.status === 403) problem(error)
      else throw error
    }
  })
  let results
  let toss
  let session,
    room,
    timer,
    loading = false,
    sending = false,
    generation = 0,
    listVersion
  const stop = () => {
    clearTimeout(timer)
    generation++
  }
  const alert = (text) => {
    if (dialog.open) feedback.textContent = text
    else {
      const layer = document.querySelector('#toss[open], #modal[open]') || document.body
      if (toast.parentNode !== layer) layer.append(toast)
      toast.textContent = text
    }
  }
  function forget() {
    stop()
    chat.reset()
    results = null
    toss?.close()
    toss = null
    sending = false
    save('bc-seat', null)
    session = room = null
    toast.textContent = ''
    document.body.append(toast)
  }
  function close() {
    stop()
    dialog.close()
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  }
  function screen(type) {
    stop()
    toast.textContent = feedback.textContent = ''
    dialog.dataset.screen = type
    dialog.scrollTop = 0
    find('.clubClose').hidden = type === 'wait'
    if (!dialog.open) dialog.showModal()
    if (type !== 'wait') find('.clubClose').focus({ preventScroll: true })
  }
  function setBusy(busy) {
    loading = busy
    dialog.toggleAttribute('aria-busy', busy)
    dialog.querySelectorAll('button:not([data-full])').forEach((button) => {
      button.disabled = busy
    })
  }
  function explain() {
    find('.visibilityNote').textContent =
      form.elements.privacy.value === 'private'
        ? 'Sur invitation uniquement. Match invisible dans la liste.'
        : 'Visible dans la liste. Tout le monde peut vous rejoindre.'
  }
  form.onchange = explain
  explain()
  async function refresh() {
    if (!dialog.open || dialog.dataset.screen !== 'browse') return
    const id = generation
    clearTimeout(timer)
    find('.refresh').disabled = true
    find('.refresh').classList.add('spin')
    try {
      const { matches } = await request('list')
      if (id !== generation) return
      const version = JSON.stringify(matches)
      if (version === listVersion) return
      listVersion = version
      list.replaceChildren()
      if (!matches.length)
        list.innerHTML = `<div class="clubEmpty">
        <svg viewBox="0 0 170 76" aria-hidden="true">
          <path d="M12 61Q54 -6 109 34" stroke="#afa1d0" stroke-width="2.8" stroke-dasharray="6 7" fill="none"/>
          <use href="#nacre" transform="translate(126 40) rotate(119) scale(.8)"/>
        </svg>
        <strong>Aucun match public</strong>
        <p>Créez un match public pour accueillir un adversaire.</p></div>`
      for (const match of matches) {
        const open = match.status === 'open'
        const row = document.createElement('div')
        row.className = 'clubRow'
        row.innerHTML = '<div><strong></strong><small></small></div><button></button>'
        row.querySelector('strong').textContent = open ? match.host : match.host + ' · ' + match.guest
        row.querySelector('small').textContent = match.goal + ' pts · ' + (open ? '1 place libre' : 'Complet')
        const join = row.querySelector('button')
        join.textContent = open ? 'Rejoindre' : 'En jeu'
        if (!open) join.dataset.full = 'true'
        join.disabled = !open || loading
        if (open) join.onclick = () => enter(match.code)
        list.append(row)
      }
    } catch (error) {
      if (id === generation && !listVersion) list.textContent = error.message
    } finally {
      if (id === generation) {
        find('.refresh').disabled = loading
        find('.refresh').classList.remove('spin')
        timer = setTimeout(refresh, document.hidden ? 16000 : 4500)
      }
    }
  }
  function tab(join) {
    dialog.classList.toggle('joinTab', join)
    find('.tabJoin').setAttribute('aria-pressed', String(join))
    find('.tabCreate').setAttribute('aria-pressed', String(!join))
    feedback.textContent = ''
  }
  find('.tabCreate').onclick = () => tab(false)
  find('.tabJoin').onclick = () => tab(true)
  function browse() {
    tab(false)
    screen('browse')
    listVersion = ''
    field.value = ''
    list.textContent = 'Recherche des matchs…'
    refresh()
  }
  function open(invitation) {
    nick.value = read('bc-name') || ''
    if (!invitation) return browse()
    screen('invite')
    field.value = invitation
    find('.clubInvite span').textContent = group(invitation)
  }
  function codeFromField() {
    return clean(field.value.split('#match=').at(-1))
  }
  function waiting() {
    screen('wait')
    find('.clubDetails').textContent =
      room.host +
      ' · ' +
      (room.private ? 'Privé' : 'Public') +
      ' · Deux sets gagnants de ' +
      room.goal +
      ' points'
    find('.shareCode').textContent = group(room.code)
    find('.clubHelp').textContent = room.private
      ? 'Envoyez le lien ou le code à votre adversaire. Gardez cette page ouverte.'
      : 'Votre match apparaît dans la liste publique. Gardez cette page ouverte.'
    find('.linkBackup').hidden = true
    schedule()
  }
  async function copy(value, message) {
    try {
      await navigator.clipboard.writeText(value)
      alert(message)
    } catch {
      const box = find('.linkBackup')
      box.hidden = false
      box.value = value
      box.select()
      alert('Copiez le texte sélectionné pour le partager.')
    }
  }
  find('.share').onclick = () =>
    copy(location.origin + location.pathname + '#match=' + room.code, 'Lien copié')
  find('.copyCode').onclick = () => copy(room.code, 'Code copié')
  async function enter(code) {
    if (loading) return
    if (!nick.value.trim()) {
      nick.focus()
      return alert('Entrez votre pseudo pour jouer.')
    }
    if (code !== undefined && !/^[A-HJ-NP-Z2-9]{12}$/.test(code))
      return alert('Vérifiez les 12 caractères du code ou collez le lien complet.')
    setBusy(true)
    feedback.textContent = ''
    const token = secret()
    const name = nick.value.trim()
    try {
      const body = code
        ? { code, name, token }
        : {
            name,
            token,
            goal: Number(form.elements.goal.value),
            private: form.elements.privacy.value === 'private',
          }
      const claim = () => request(code ? 'join' : 'create', body)
      // Reuse the same seat if the server committed but the reply was lost.
      const data = await claim().catch((error) => {
        if (error.status) throw error
        return claim()
      })
      session = { code: data.code, token }
      save('bc-name', name)
      save('bc-seat', session)
      receive(data, true)
    } catch (error) {
      alert(error.message)
    } finally {
      setBusy(false)
    }
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    if (dialog.dataset.screen === 'invite') enter(codeFromField())
    else if (!find('.clubCreate').offsetWidth) field.focus()
    else enter()
  }
  find('.clubInvite').onsubmit = find('.clubCode').onsubmit = (event) => {
    event.preventDefault()
    enter(codeFromField())
  }
  find('.allRooms').onclick = () => {
    browse()
    tab(true)
  }
  find('.refresh').onclick = refresh
  find('.clubClose').onclick = close
  dialog.oncancel = (event) => {
    event.preventDefault()
    if (!loading && !session) close()
  }
  find('.cancelRoom').onclick = async () => {
    setBusy(true)
    try {
      await request('leave', session)
      forget()
      browse()
    } catch (error) {
      if (error.status === 410) {
        forget()
        browse()
      } else alert(error.message)
    } finally {
      setBusy(false)
    }
  }

  // While a stroke is being shown, advance neither the match nor the remote
  // cursor. Each frame comes from the same authoritative turn on the server.
  // The final score remains visible on both screens until both players opt in.
  function showOffer(state) {
    if (!results) return
    const { button, other } = results
    button.disabled = state === 'closed' || state === 'waiting' || sending
    button.textContent =
      state === 'closed'
        ? other + ' a quitté le match'
        : state === 'waiting'
          ? 'En attente de ' + other + '…'
          : state === 'invited'
            ? 'Accepter la revanche de ' + other
            : 'Revanche'
    if (state === 'closed') {
      clearTimeout(timer)
      save('bc-seat', null)
    }
  }
  function final(button, other) {
    chat.reset()
    results = { button, other }
    showOffer(room.rematch)
    schedule()
  }
  async function rematch() {
    if (!session || !results || sending) return
    stop()
    const id = generation
    sending = true
    showOffer(room.rematch)
    try {
      const data = await request('rematch', { ...session, since: room.revision })
      if (id === generation) {
        sending = false
        receive(data)
      }
    } catch (error) {
      if (id !== generation) return
      sending = false
      showOffer(room.rematch)
      problem(error)
    }
  }
  function receive(data, first = false) {
    if (results) {
      if (data.status === 'done') {
        room.rematch = data.rematch
        showOffer(data.rematch)
        return schedule()
      }
      results = null
      hooks.exit()
      room = null
    }
    const started = !room?.game
    const wasReady = room?.accepted
    if (data.game) {
      // A guest can pick before the host's first poll.
      if (!toss && !first && started && !data.action) showToss(data)
      if (started) chat.start(data)
      chat.update(data.chat)
      if (toss) {
        room = data
        toss.reveal(data)
        return schedule()
      }
      room = data
      toast.textContent = ''
      if (first || started || !data.action) {
        close()
        hooks.begin(data, true)
      } else hooks.apply(data.action, data.game)
    } else if (data.status === 'open') {
      room = data
      if (first) waiting()
    } else if (data.pending) {
      room = data
      if (!toss) showToss(data)
    } else if (data.accepted && !wasReady) {
      room.accepted = true
      hooks.wait()
    }
    schedule()
  }
  function showToss(data) {
    close()
    toss = hooks.toss(data, choose, leave, (result) => {
      toss = null
      hooks.begin(result, false)
    })
  }
  async function choose(choice) {
    if (!room || sending) return
    stop()
    sending = true
    const id = generation
    try {
      const result = await request('choose', { ...session, choice, since: room.revision })
      if (id === generation) receive(result)
    } catch (error) {
      if (id === generation) problem(error)
    } finally {
      if (id === generation) sending = false
    }
  }
  function schedule() {
    clearTimeout(timer)
    if (!room || (room.game?.phase === 'over' && (!results || room.rematch === 'closed'))) return
    const turn = room.game?.turn === 0 && room.game.phase === 'rally'
    timer = setTimeout(watch, document.hidden ? 10000 : turn ? 2200 : 1050)
  }
  function problem(error) {
    if (error.status === 410 || error.status === 403) {
      if (results) {
        room.rematch = 'closed'
        showOffer('closed')
        return
      }
      const started = Boolean(room?.game)
      forget()
      if (started) hooks.exit()
      browse()
      alert(error.message)
      return
    }
    alert(error.message)
    schedule()
  }
  async function watch() {
    if (!session) return
    // Presence and chat continue through pauses, point screens and cinematics.
    // A background mobile tab stops renewing its seat until it returns.
    if (loading || sending || (document.hidden && room?.status === 'live')) return schedule()
    const presenceOnly = Boolean(!results && room?.game && !hooks.canSync())
    const id = generation
    try {
      const update = await request('watch', { ...session, since: room?.revision, presenceOnly })
      if (id !== generation || sending) return
      if (update.away) alert('Adversaire déconnecté · reprise possible pendant ' + update.away + ' s')
      else toast.textContent = ''
      if (!results && room?.game) {
        chat.update(update.chat)
        if (presenceOnly || !hooks.canSync()) return
      }
      receive(update, !room)
    } catch (error) {
      if (id === generation) problem(error)
    } finally {
      if (id === generation) schedule()
    }
  }
  async function send(action) {
    if (!room || sending) return
    stop()
    sending = true
    const id = generation
    const slow = setTimeout(() => alert('Envoi du coup…'), 1200)
    try {
      const update = await request('move', { ...session, since: room.revision, action })
      if (id !== generation) return
      sending = false
      toast.textContent = ''
      receive(update)
    } catch (error) {
      if (id !== generation) return
      sending = false
      hooks.retry()
      problem(error)
    } finally {
      clearTimeout(slow)
    }
  }
  async function leave(browseAfter = false) {
    if (sending || !session) return
    const current = session
    forget()
    hooks.exit()
    if (browseAfter === true) open()
    try {
      await request('leave', current)
    } catch {
      /* Abandoned seats expire. */
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && session && room && !sending) {
      stop()
      watch()
    }
  })
  function init() {
    const link = document.getElementById('online')
    link.hidden = false
    if (location.protocol === 'file:') {
      link.querySelector('small').textContent = 'Ouvrir les matchs sur le site'
      link.onclick = () =>
        window.open(
          'https://badmintoncard-arena.companionablesunflower16.chatgpt.site/#en-ligne',
          '_blank',
          'noopener',
        )
      return
    }
    link.onclick = () => open()
    const invitation = clean(location.hash.split('#match=')[1] || '')
    session = read('bc-seat')
    if (session?.code) {
      // A refresh should recover the original seat even during a brief outage.
      screen('restore')
      find('.clubClose').hidden = false
      find('.clubTop h2').textContent = 'Reconnexion au match…'
      const back = () => {
        find('.clubTop h2').textContent = 'Jouer en ligne'
        find('.clubClose').onclick = close
      }
      find('.clubClose').onclick = () => {
        back()
        forget()
        close()
      }
      const id = generation
      const resume = async () => {
        if (!session || generation !== id) return
        try {
          const data = await request('watch', session)
          if (session && generation === id) {
            back()
            receive(data, true)
          }
        } catch (error) {
          if (id !== generation) return
          if (error.status === 403 || error.status === 410) {
            back()
            forget()
            open(invitation)
            alert(error.message)
          } else {
            alert('Reconnexion en cours…')
            timer = setTimeout(resume, 2400)
          }
        }
      }
      resume()
    } else if (invitation.length === 12 || location.hash === '#en-ligne') open(invitation)
  }
  return { init, send, leave, open, final, rematch, busy: () => sending }
}
