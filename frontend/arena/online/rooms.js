import { formats, newGame, step } from '../../src/game/engine'

// One D1 row owns a table. Only this module has both hands and the draw order.
const minute = 60_000
const lifetime = 30 * minute
// A refresh or a short Wi-Fi handover should not cost a player their seat.
const grace = 25_000
// In a finished match ready records a rematch proposal by seat (1 or 2),
// or a departure. A new toss uses a fresh revision against late requests.
const left = -1
const tossing = 3
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const codePattern = /^[A-HJ-NP-Z2-9]{12}$/
const pickCode = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => alphabet[n % 32]).join('')
const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } })

function fail(status, message) {
  throw json({ error: message }, status)
}

function nameOf(value) {
  const name = typeof value === 'string' ? value.normalize('NFC').trim().replace(/ +/g, ' ') : ''
  if (!/^[\p{L}\p{N}][\p{L}\p{N} ._’-]{0,11}$/u.test(name) || /^(vous|ordinateur)$/i.test(name))
    fail(400, 'Choisissez un pseudo de 1 à 12 lettres ou chiffres.')
  return name
}

async function hash(token) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) fail(403, 'Place non reconnue.')
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function command(value) {
  if (value?.type === 'next' || value?.type === 'draw') return { type: value.type }
  if (
    value?.type !== 'play' ||
    !Number.isInteger(value.card) ||
    ![0, 1].includes(value.face) ||
    (value.winPoint !== undefined && !Number.isInteger(value.winPoint))
  )
    fail(400, 'Coup inconnu.')
  return { type: 'play', card: value.card, face: value.face, winPoint: value.winPoint }
}

// A player may draw up to three times before playing. Keep these transitions
// so a slower screen can animate every draw, without duplicating the full log.
function snapshot(game, revision, action) {
  const { top, goal, turn, server, hands, scores, sets, phase, pointReason, draws, lets } = game
  return {
    revision,
    action,
    top,
    goal,
    turn,
    server,
    hands,
    scores,
    sets,
    phase,
    pointReason,
    draws,
    lets,
    stock: game.deck.length,
    entries: game.history.length,
  }
}

function view(row, seat, since) {
  const { code, host, guest, goal, status, revision, hidden, ready } = row
  const room = {
    code,
    host,
    guest,
    goal,
    status,
    private: Boolean(hidden),
    seat,
    revision,
    accepted: ready === seat + 1,
  }
  if (status === 'open') return room
  room.chat = JSON.parse(row.messages)
  if (status === 'done') {
    room.rematch =
      ready === left ? 'closed' : ready === 0 ? 'available' : ready === seat + 1 ? 'waiting' : 'invited'
    room.accepted = false
  }
  if (revision === 0 || ready === tossing)
    return { ...room, pending: true, picker: JSON.parse(row.data).picker }
  if (revision === since) return room
  const { game, frames, choice, face, picker } = JSON.parse(row.data)
  const frame = frames.find((f) => f.revision === since + 1) ?? frames.at(-1)
  // Rotate the table for the guest. The card zones are relative to the hitter.
  const sides = (pair) => (seat ? [pair[1], pair[0]] : pair)
  const history = game.history.slice(0, frame.entries).map((entry) => {
    if (!seat) return entry
    const copy = { ...entry, player: 1 - entry.player }
    if (entry.score) copy.score = entry.score.split(' – ').reverse().join(' – ')
    return copy
  })
  return {
    ...room,
    choice,
    picker,
    face,
    revision: frame.revision,
    action: frame.action,
    game: {
      hands: [frame.hands[seat], Array(frame.hands[1 - seat].length).fill(null)],
      deck: Array(frame.stock).fill(null),
      scores: sides(frame.scores),
      sets: frame.sets.map(sides),
      server: frame.server ^ seat,
      turn: frame.turn ^ seat,
      goal,
      history,
      top: frame.top,
      phase: frame.phase,
      pointReason: frame.pointReason,
      draws: frame.draws,
      lets: frame.lets && sides(frame.lets),
    },
  }
}

async function handle(db, input, now) {
  const { op, code, since } = input
  if (['create', 'join'].includes(op) && input.protocol !== 2)
    fail(409, 'Actualisez la page pour accéder au nouveau tirage au sort.')
  const query = (sql, ...args) => db.prepare(sql).bind(...args)
  if (op === 'list') {
    const { results } = await query(
      `SELECT host, guest, goal, status, CASE WHEN status = 'open' THEN code END AS code
       FROM matches WHERE hidden = 0 AND
       ((status = 'open' AND updated > ?) OR (status = 'live' AND updated > ? AND min(host_seen, guest_seen) > ?))
       ORDER BY status DESC, updated DESC LIMIT 50`,
      now - minute,
      now - lifetime,
      now - grace,
    ).all()
    return { matches: results }
  }
  const key = await hash(input.token)
  if (op === 'create') {
    const host = nameOf(input.name)
    if (!formats.includes(input.goal) || typeof input.private !== 'boolean')
      fail(400, 'Choisissez un format et une visibilité.')
    await db.batch([
      query('DELETE FROM matches WHERE updated <= ?', now - lifetime),
      query(
        `INSERT INTO matches(code, host, host_key, hidden, goal, updated, status, revision, ready, data)
        VALUES(?,?,?,?,?,?,'open',0,0,?) ON CONFLICT(host_key) DO NOTHING`,
        pickCode(),
        host,
        key,
        Number(input.private),
        input.goal,
        now,
        '{}',
      ),
    ])
    return view(await query('SELECT * FROM matches WHERE host_key=?', key).first(), 0)
  }
  if (typeof code !== 'string' || !codePattern.test(code)) fail(400, 'Vérifiez les 12 caractères du code.')
  if (!['join', 'watch', 'move', 'leave', 'choose', 'chat', 'rematch'].includes(op))
    fail(400, 'Demande inconnue.')
  for (let attempt = 0; attempt < 3; attempt++) {
    // Unchanged polls only need metadata. Never return the raw row.
    const row = await query(
      `SELECT code,host,guest,host_key,guest_key,hidden,goal,updated,status,revision,ready,host_seen,guest_seen,messages,
      CASE WHEN revision > 0 AND ready!=3 AND revision = ? THEN NULL ELSE data END AS data FROM matches WHERE code=? AND updated>?`,
      op === 'watch' && Number.isInteger(since) ? since : -1,
      code,
      now - lifetime,
    ).first()
    if (!row) fail(410, 'Match fermé par votre adversaire ou expiré.')
    const seat = row.host_key === key ? 0 : row.guest_key === key ? 1 : -1
    if (op === 'join') {
      if (seat >= 0) return view(row, seat)
      if (row.status !== 'open') fail(409, 'Ce match est déjà complet.')
      if (now - row.updated > minute) fail(410, 'La personne qui a créé le match est déconnectée.')
      const guest = nameOf(input.name)
      const picker = crypto.getRandomValues(new Uint8Array(1))[0] & 1
      const data = JSON.stringify({ picker })
      const result = await query(
        `UPDATE matches SET guest=?,guest_key=?,status='live',updated=?,host_seen=?,guest_seen=?,data=?
        WHERE code=? AND status='open'`,
        guest,
        key,
        now,
        now,
        now,
        data,
        code,
      ).run()
      if (!result.meta.changes) continue
      return view({ ...row, guest, status: 'live', data }, 1)
    }
    if (seat < 0) fail(403, 'Cette place n’est plus disponible.')
    if (op === 'leave') {
      // Keep a finished result available to the other player until expiry.
      if (row.status === 'done') {
        await query(
          "UPDATE matches SET ready=? WHERE code=? AND status='done' AND revision=?",
          left,
          code,
          row.revision,
        ).run()
      } else await query("DELETE FROM matches WHERE code=? AND status!='done'", code).run()
      return { closed: true }
    }
    const playing = row.status === 'live'
    const mine = seat === 0 ? 'host_seen' : 'guest_seen'
    const other = seat === 0 ? 'guest_seen' : 'host_seen'
    if (row.status === 'done' && row.ready !== left) {
      if (now - row[other] > grace) {
        const closed = await query(
          "UPDATE matches SET ready=? WHERE code=? AND status='done' AND revision=? AND min(host_seen,guest_seen)<?",
          left,
          code,
          row.revision,
          now - grace,
        ).run()
        if (!closed.meta.changes) continue
        row.ready = left
      } else if (now - row[mine] >= 3500) {
        await query(`UPDATE matches SET ${mine}=? WHERE code=? AND ${mine}<?`, now, code, now).run()
      }
    }
    if (op === 'rematch') {
      if (playing && since < row.revision) return view(row, seat)
      if (row.status !== 'done' || since !== row.revision) fail(409, 'Le match n’est pas terminé.')
      if (row.ready === left || row.ready === seat + 1) return view(row, seat, since)
      if (row.ready === 0) {
        const proposed = await query(
          "UPDATE matches SET ready=?,updated=? WHERE code=? AND status='done' AND revision=? AND ready=0",
          seat + 1,
          now,
          code,
          since,
        ).run()
        if (!proposed.meta.changes) continue
        return view({ ...row, ready: seat + 1 }, seat, since)
      }
      const data = JSON.stringify({ picker: crypto.getRandomValues(new Uint8Array(1))[0] & 1 })
      const reset = await query(
        "UPDATE matches SET status='live', revision=revision+1,ready=?,updated=?,host_seen=?,guest_seen=?,data=?,messages='[]' WHERE code=? AND status='done' AND revision=? AND ready=?",
        tossing,
        now,
        now,
        now,
        data,
        code,
        since,
        row.ready,
      ).run()
      if (!reset.meta.changes) continue
      return view({ ...row, status: 'live', revision: since + 1, ready: tossing, data, messages: '[]' }, seat)
    }
    if (playing) {
      // Neither a late move nor a background tab can revive an expired table.
      if (Math.min(row.host_seen, row.guest_seen) <= now - grace) {
        const closed = await query(
          "DELETE FROM matches WHERE code=? AND status='live' AND min(host_seen,guest_seen)<=?",
          code,
          now - grace,
        ).run()
        if (!closed.meta.changes) continue
        fail(410, 'Match terminé après 25 secondes de déconnexion.')
      }
      if (now - row[mine] >= 3500) {
        await query(`UPDATE matches SET ${mine}=? WHERE code=? AND ${mine}<?`, now, code, now).run()
      }
    }
    if (op === 'watch') {
      if (row.status === 'open' && now - row.updated > 20_000)
        await query('UPDATE matches SET updated=? WHERE code=? AND updated=?', now, code, row.updated).run()
      const answer = view(row, seat, input.presenceOnly ? row.revision : since)
      if (playing && now - row[other] > 10_000) answer.away = Math.ceil((grace - now + row[other]) / 1000)
      return answer
    }
    if (row.status === 'done' && op === 'move' && Number.isInteger(since) && since < row.revision)
      return view(row, seat, since)
    if (!playing) fail(409, 'La partie n’est pas en cours.')
    if (op === 'choose') {
      const { picker } = JSON.parse(row.data)
      if (seat !== picker) fail(403, 'Votre adversaire choisit sa couleur.')
      const choice = input.choice
      if (![0, 1].includes(choice)) fail(400, 'Choisissez une couleur.')
      if (row.revision > 0 && row.ready !== tossing) return view(row, seat)
      if (row.ready === tossing && since !== row.revision) fail(409, 'Le tirage a changé.')
      const face = crypto.getRandomValues(new Uint8Array(1))[0] & 1
      const game = newGame(row.goal, false, choice === face ? picker : 1 - picker)
      const initial = row.revision + 1
      const data = JSON.stringify({ picker, choice, face, game, frames: [snapshot(game, initial, null)] })
      const result = await query(
        "UPDATE matches SET updated=?, revision=revision+1,ready=0, data=? WHERE code=? AND status='live' AND revision=?",
        now,
        data,
        code,
        row.revision,
      ).run()
      if (!result.meta.changes) continue
      return view({ ...row, revision: initial, ready: 0, data }, seat)
    }
    if (!row.revision || row.ready === tossing) fail(409, 'Attendez le tirage au sort.')
    if (op === 'chat') {
      const text =
        typeof input.text === 'string'
          ? input.text.replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, ' ').trim()
          : ''
      if (!text || text.length > 160) fail(400, 'Saisissez un message de 1 à 160 caractères.')
      const messages = JSON.parse(row.messages)
      const last = messages.findLast((m) => m.seat === seat)
      if (last && now - last.at < 900) fail(429, 'Attendez une seconde avant de renvoyer un message.')
      const id = (messages.at(-1)?.id ?? 0) + 1
      const chat = [...messages.slice(-23), { id, seat, text, at: now }]
      const result = await query(
        "UPDATE matches SET messages=? WHERE code=? AND status='live' AND messages=?",
        JSON.stringify(chat),
        code,
        row.messages,
      ).run()
      if (!result.meta.changes) continue
      return { chat }
    }
    // A retry after a lost response retrieves the committed transition.
    if (!Number.isInteger(since) || since < 1 || since > row.revision) fail(409, 'Actualisez la partie.')
    if (row.revision !== since) return view(row, seat, since)
    const data = JSON.parse(row.data)
    const { game } = data
    const action = command(input.action)
    if (action.type === 'next') {
      if (!['let', 'point', 'set'].includes(game.phase)) fail(409, 'L’échange est encore en cours.')
      if (row.ready === seat + 1) return view(row, seat, since)
      if (!row.ready) {
        const result = await query(
          `UPDATE matches SET ready=?,updated=? WHERE code=? AND revision=? AND ready=0`,
          seat + 1,
          now,
          code,
          since,
        ).run()
        if (!result.meta.changes) continue
        return view({ ...row, ready: seat + 1 }, seat, since)
      }
    } else if (seat !== game.turn) fail(409, 'C’est au tour de votre adversaire.')
    const next = step(game, action)
    if (next === game) fail(409, 'Ce coup n’est pas autorisé.')
    const revision = since + 1
    data.game = next
    data.frames = [...data.frames.slice(-4), snapshot(next, revision, action)]
    const status = next.phase === 'over' ? 'done' : 'live'
    const payload = JSON.stringify(data)
    const result = await query(
      `UPDATE matches SET revision=?,updated=?,ready=0,status=?,data=?,
       messages=CASE WHEN ?='done' THEN '[]' ELSE messages END
      WHERE code=? AND revision=? AND ready=?`,
      revision,
      now,
      status,
      payload,
      status,
      code,
      since,
      row.ready,
    ).run()
    if (result.meta.changes)
      return view(
        {
          ...row,
          revision,
          ready: 0,
          status,
          data: payload,
          messages: status === 'done' ? '[]' : row.messages,
        },
        seat,
        since,
      )
  }
  fail(409, 'Le match vient de changer. Réessayez.')
}

export async function roomApi(request, db) {
  try {
    if (request.method !== 'POST') fail(405, 'Utilisez le menu Jouer en ligne.')
    if (
      request.headers.get('sec-fetch-site') === 'cross-site' ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json'
    )
      fail(403, 'Accès refusé.')
    if (Number(request.headers.get('content-length')) > 2048) fail(413, 'Demande trop longue.')
    const input = await request.json().catch(() => null)
    if (!input || typeof input !== 'object') fail(400, 'Demande invalide.')
    return json(await handle(db, input, Date.now()))
  } catch (error) {
    if (error instanceof Response) return error
    console.error('Échec de synchronisation', error.message)
    return json({ error: 'Le salon est momentanément indisponible.' }, 503)
  }
}
