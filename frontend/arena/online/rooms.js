import { formats, newGame, step } from '../../src/game/engine'

// One D1 row owns a table. Only this module has both hands and the draw order.
const minute = 60_000
const lifetime = 30 * minute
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
  const { top, goal, turn, server, hands, scores, sets, phase, pointReason, draws } = game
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
  if (status === 'open' || revision === since) return room
  const { game, frames, choice, face } = JSON.parse(row.data)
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
    },
  }
}

async function handle(db, input, now) {
  const { op, code, since } = input
  const query = (sql, ...args) => db.prepare(sql).bind(...args)
  if (op === 'list') {
    const { results } = await query(
      `SELECT host, guest, goal, status, CASE WHEN status = 'open' THEN code END AS code
       FROM matches WHERE hidden = 0 AND
       ((status = 'open' AND updated > ?) OR (status = 'live' AND updated > ?))
       ORDER BY status DESC, updated DESC LIMIT 50`,
      now - minute,
      now - lifetime,
    ).all()
    return { matches: results }
  }
  const key = await hash(input.token)
  if (op === 'create') {
    const host = nameOf(input.name)
    if (!formats.includes(input.goal) || typeof input.private !== 'boolean' || ![0, 1].includes(input.choice))
      fail(400, 'Choisissez un format, une visibilité et une couleur.')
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
        JSON.stringify({ choice: input.choice }),
      ),
    ])
    return view(await query('SELECT * FROM matches WHERE host_key=?', key).first(), 0)
  }
  if (typeof code !== 'string' || !codePattern.test(code)) fail(400, 'Vérifiez les 12 caractères du code.')
  if (!['join', 'watch', 'move', 'leave'].includes(op)) fail(400, 'Demande inconnue.')
  for (let attempt = 0; attempt < 3; attempt++) {
    // Unchanged polls only need metadata. Never return the raw row.
    const row = await query(
      `SELECT code,host,guest,host_key,guest_key,hidden,goal,updated,status,revision,ready,
      CASE WHEN revision = ? THEN NULL ELSE data END AS data FROM matches WHERE code=? AND updated>?`,
      op === 'watch' && Number.isInteger(since) ? since : -1,
      code,
      now - lifetime,
    ).first()
    if (!row) fail(410, 'Ce match a été fermé ou a expiré.')
    const seat = row.host_key === key ? 0 : row.guest_key === key ? 1 : -1
    if (op === 'join') {
      if (seat >= 0) return view(row, seat)
      if (row.status !== 'open') fail(409, 'Ce match est déjà complet.')
      if (now - row.updated > minute) fail(410, 'La personne qui a créé le match est déconnectée.')
      const guest = nameOf(input.name)
      const { choice } = JSON.parse(row.data)
      const face = crypto.getRandomValues(new Uint8Array(1))[0] & 1
      const game = newGame(row.goal, false, choice === face ? 0 : 1)
      const data = JSON.stringify({ choice, face, game, frames: [snapshot(game, 1, null)] })
      const result = await query(
        `UPDATE matches SET guest=?,guest_key=?,status='live',updated=?,revision=1,data=?
        WHERE code=? AND status='open'`,
        guest,
        key,
        now,
        data,
        code,
      ).run()
      if (!result.meta.changes) continue
      return view({ ...row, guest, status: 'live', revision: 1, data }, 1)
    }
    if (seat < 0) fail(403, 'Cette place n’est plus disponible.')
    if (op === 'leave') {
      // Keep a finished result available to the other player until expiry.
      await query("DELETE FROM matches WHERE code=? AND status!='done'", code).run()
      return { closed: true }
    }
    if (op === 'watch') {
      if (row.status === 'open' && now - row.updated > 20_000)
        await query('UPDATE matches SET updated=? WHERE code=? AND updated=?', now, code, row.updated).run()
      return view(row, seat, since)
    }
    // A retry after a lost response retrieves the committed transition.
    if (!Number.isInteger(since) || since < 1 || since > row.revision) fail(409, 'Actualisez la partie.')
    if (row.revision !== since) return view(row, seat, since)
    if (row.status !== 'live') fail(409, 'La partie n’est pas en cours.')
    const data = JSON.parse(row.data)
    const { game } = data
    const action = command(input.action)
    if (action.type === 'next') {
      if (!['point', 'set'].includes(game.phase)) fail(409, 'L’échange est encore en cours.')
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
      `UPDATE matches SET revision=?,updated=?,ready=0,status=?,data=?
      WHERE code=? AND revision=? AND ready=?`,
      revision,
      now,
      status,
      payload,
      code,
      since,
      row.ready,
    ).run()
    if (result.meta.changes) return view({ ...row, revision, ready: 0, status, data: payload }, seat, since)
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
