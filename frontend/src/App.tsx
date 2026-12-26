import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent } from 'react'
import {
  BookOpen,
  Check,
  ChevronRight,
  CircleHelp,
  GalleryHorizontalEnd,
  History,
  Layers3,
  RotateCcw,
  Settings,
  Trophy,
  ChevronLeft,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { Arena } from './Arena'
import { Card, Logo, Back } from './Cards'
import {
  cards,
  computer,
  drawsLeft,
  formats,
  legal,
  newGame,
  options,
  other,
  play,
  plays,
  setWins,
  setNumber,
  step,
  zones,
  type Action,
  type Face,
  type Game,
  type Special,
} from './game/engine'
import { effects, label, shotName, family } from './game/labels'
import { chime, unlock } from './game/sound'
import { replies } from '../../backend/src/data/replies'
import notices from './NOTICE.txt?raw'
import { Island } from './Island'
import { printOrder } from './game/printed'
import { routeColor } from './game/layout'
import './App.css'

type Panel = 'cards' | 'rules' | 'log' | 'settings' | 'last' | 'pile' | number
const players = ['Vous', 'IA']
function Modal({ title, children, close }: { title: string; children: ReactNode; close?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close?.()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close?.()
      }}
    >
      <div className="dialogBody">
        <h2>{title}</h2>
        {close && (
          <button className="iconButton close" aria-label="Fermer" onClick={close}>
            <X />
          </button>
        )}
        {children}
      </div>
    </dialog>
  )
}

function Rules({ top }: { top: Face }) {
  const valid = replies[top.move as keyof typeof replies]
  return (
    <div className="helpText">
      <div className="tip">
        <strong>Sur {shotName(top.move, top.from).toLowerCase()}</strong>
        {valid ? (
          <p>
            Depuis la zone « {zones[top.to!]} », répondez avec{' '}
            {valid.map((m) => family[m].toLowerCase()).join(', ')} ou une spéciale compatible.
          </p>
        ) : (
          <p>{effects[top.move as Special]}</p>
        )}
      </div>
      <h3>Renvoyer le volant</h3>
      <p>
        Les cartes dorées sont jouables. Sur le mini-terrain, partez du pion bleu à gauche ou du pion rouge à
        droite. Suivez les pointillés jusqu’au volant blanc. La zone de départ doit correspondre à la chute du
        volant et le coup doit être autorisé. Sur le grand terrain, vous jouez à gauche. Survolez une carte
        jouable pour visualiser le retour en bleu clair.
      </p>
      <h3>Remporter le point</h3>
      <p>
        Sans réponse, piochez une carte à la fois, jusqu’à trois fois, même au-delà de dix cartes. Si aucun
        retour ne convient, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un
        seul Let par set. Ensuite, le point va à l’adversaire. Certaines cartes spéciales permettent aussi de
        conclure l’échange.
      </p>
      <h3>Servir</h3>
      <p>
        Le gagnant du point sert. Le service est automatique, à droite si son score est pair, à gauche s’il
        est impair. Chacun garde sa main entre les échanges. Le jeu la complète uniquement si elle passe sous
        sept cartes. Gagnez deux sets avec deux points d’avance. Le score
        maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points.
      </p>
      <details>
        <summary>Les cinq cartes spéciales</summary>
        {Object.entries(effects).map(([m, t]) => (
          <p key={m}>
            <b>{label[m as Special]}</b> · {t}
          </p>
        ))}
      </details>
      <details>
        <summary>Table des retours</summary>
        {Object.entries(replies).map(([m, ls]) => (
          <p key={m}>
            <b>{family[m as keyof typeof replies]}</b> · {ls.map((l) => family[l]).join(', ')}
          </p>
        ))}
      </details>
      <details>
        <summary>Crédits et licences</summary>
        <pre className="licenses">{notices}</pre>
      </details>
      <p className="muted">
        Touches 1 à 9 et 0 pour consulter une carte, espace pour piocher ou poursuivre, Échap pour fermer une
        fenêtre.
      </p>
    </div>
  )
}

function Review({ game, id, submit }: { game: Game; id: number; submit: (a: Action) => void }) {
  const faces = cards[id],
    valid = options(game, id)
  const [detail, setDetail] = useState<Face | null>(null)
  const front = detail ?? valid[0] ?? faces[0]
  return (
    <div className="review">
      <div className="bigCard">
        <Card face={front} highlight={!!detail || valid.length === 1} />
      </div>
      <div className="choices">
        {front.from ? (
          <p>
            Réception · <b>{game.top.to ? zones[game.top.to] : 'Mi-court'}</b>
          </p>
        ) : (
          <p>{effects[front.move as Special]}</p>
        )}
        {faces.map((f, i) => {
          const ok = legal(game.top, f)
          return (
            <button
              className="choice"
              key={i}
              disabled={!ok}
              onMouseEnter={() => setDetail(f)}
              onFocus={() => setDetail(f)}
              onMouseLeave={() => setDetail(null)}
              onBlur={() => setDetail(null)}
              onClick={() => submit(play(f))}
            >
              <span>
                <b>
                  {f.from && <i className="choiceDot" style={{ background: routeColor(f.from) }} />}
                  {ok ? 'Jouer · ' : ''}
                  {shotName(f.move, f.from)}
                </b>
                {f.from && (
                  <small>
                    {zones[f.from]} <ChevronRight /> {zones[f.to!]}
                  </small>
                )}
              </span>
              {ok && <Check size={23} />}
            </button>
          )
        })}
        {!valid.length && <p className="hint">Cette carte ne répond pas au coup actuel.</p>}
      </div>
    </div>
  )
}

function Score({ game }: { game: Game }) {
  return (
    <div className="scoreboard" aria-label={'Score, vous ' + game.scores[0] + ', IA ' + game.scores[1]}>
      <div className="team me">
        <b>
          Vous
          <small>
            <Layers3 />
            {game.hands[0].length}
          </small>
        </b>
      </div>
      <strong key={'me' + game.scores[0]}>{game.scores[0]}</strong>
      <span className="goal">
        <Trophy />
        Set {setNumber(game)} · {game.goal} pts
      </span>
      <strong key={'ai' + game.scores[1]}>{game.scores[1]}</strong>
      <div className="team ai">
        <b>
          IA
          <small aria-label={game.hands[1].length + ' cartes adverses'}>
            <Layers3 />
            {game.hands[1].length}
          </small>
        </b>
      </div>
    </div>
  )
}

function tilt(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse') return
  const target = event.currentTarget
  const rect = target.getBoundingClientRect()
  const x = (event.clientX - rect.x) / rect.width - 0.5
  const y = (event.clientY - rect.y) / rect.height - 0.5
  for (const [name, value] of Object.entries({
    pitch: -y * 14 + 'deg',
    yaw: x * 17 + 'deg',
    'light-x': 50 + x * 100 + '%',
    'light-y': 50 + y * 100 + '%',
  }))
    target.style.setProperty('--' + name, value)
}

function Collection() {
  const [index, setIndex] = useState(0)
  const [back, setBack] = useState(false)
  const id = printOrder[index]
  const pair = cards[id]
  const turn = (n: number) => {
    setBack(false)
    setIndex((i) => (i + printOrder.length + n) % printOrder.length)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.target instanceof HTMLSelectElement) return
      if (e.key === 'ArrowRight') turn(1)
      if (e.key === 'ArrowLeft') turn(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  return (
    <div className="collection">
      <div className="browse">
        <button className="iconButton" aria-label="Carte précédente" onClick={() => turn(-1)}>
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="displayCard"
          key={id}
          onClick={() => setBack(!back)}
          aria-label={back ? 'Voir le recto' : 'Voir le verso'}
        >
          <div className={'turnCard' + (back ? ' flipped' : '')}>
            <div className="frontView">
              <Card face={pair[0]} />
            </div>
            <div className="backView">
              <Back />
            </div>
          </div>
        </button>
        <button className="iconButton" aria-label="Carte suivante" onClick={() => turn(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="collectionTools">
        <span className="pageCount">Carte {index + 1} sur 53</span>
        <button className="flipControl" onClick={() => setBack(!back)}>
          <RotateCcw size={15} />
          {back ? 'Recto' : 'Verso'}
        </button>
      </div>
      {pair.map((f, i) =>
        f.from ? (
          <p className="cardInfo" key={i}>
            <i className="choiceDot" style={{ background: routeColor(f.from) }} />
            <b>{shotName(f.move, f.from)}</b> · {zones[f.from]} <ChevronRight /> {zones[f.to!]}
          </p>
        ) : (
          <p key={i}>{effects[f.move as Special]}</p>
        ),
      )}
      <select
        value={index}
        aria-label="Aller à la carte"
        onChange={(e) => {
          setBack(false)
          setIndex(Number(e.target.value))
        }}
      >
        {printOrder.map((n, i) => (
          <option value={i} key={n}>
            {i + 1} · {[...new Set(cards[n].map((f) => shotName(f.move, f.from)))].join(' / ')}
          </option>
        ))}
      </select>
    </div>
  )
}

function App() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [game, setGame] = useState(() => newGame(15, true))
  const [panel, setPanel] = useState<Panel | null>(null)
  const [goal, setGoal] = useState(game.goal)
  const [sound, setSound] = useState(true)
  const [quick, setQuick] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [showPoint, setShowPoint] = useState(false)
  const { turn, phase, top, hands } = game
  const human = turn === 0 && phase === 'rally'
  const draw = human && !plays(game).length
  const close = () => setPanel(null)
  const submit = (a: Action) => {
    const next = step(game, a)
    if (next === game) return
    if (sound) chime(a.type === 'draw' ? 'click' : 'hit')
    close()
    setShowPoint(false)
    setHovered(null)
    setGame(next)
  }
  const restart = () => {
    setHovered(null)
    setGame(newGame(goal))
    setShowPoint(false)
    close()
  }
  function select(id: number) {
    if (!human) return
    const legalFaces = options(game, id)
    if (quick && legalFaces.length === 1) submit(play(legalFaces[0]))
    else setPanel(id)
  }
  useEffect(() => {
    if (phase === 'rally' || panel !== null) return
    const timer = setTimeout(
      () => {
        setShowPoint(true)
        if (sound) chime(phase === 'let' ? 'click' : game.server === 0 ? 'win' : 'lose')
      },
      reduced ? 30 : 620,
    )
    return () => clearTimeout(timer)
  }, [game, phase, reduced, sound, panel])
  useEffect(() => {
    if (phase !== 'rally' || turn === 0 || panel !== null) return
    const timer = setTimeout(
      () => {
        const a = computer(game)
        if (sound) chime(a.type === 'draw' ? 'click' : 'hit')
        setGame(step(game, a))
      },
      reduced ? 390 : game.draws ? 720 : 1350,
    )
    return () => clearTimeout(timer)
  }, [turn, phase, game, panel, sound, reduced])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || panel !== null) return
      if (sound) unlock()
      if (
        e.key === ' ' &&
        (showPoint || !(e.target instanceof HTMLButtonElement)) &&
        (draw || (showPoint && (phase === 'let' || phase === 'point' || phase === 'set')))
      ) {
        e.preventDefault()
        submit({ type: draw ? 'draw' : 'next' })
      } else if (/^\d$/.test(e.key) && human) {
        const id = hands[0][(Number(e.key) || 10) - 1]
        if (id) select(id)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  const title =
    phase !== 'rally'
      ? 'Fin de l’échange'
      : draw
        ? 'À vous de piocher'
        : human
          ? 'À vous de jouer !'
          : game.draws
            ? 'L’IA pioche…'
            : 'L’IA réfléchit…'
  const info = draw
    ? drawsLeft(game) + ' ' + (drawsLeft(game) === 1 ? 'pioche restante' : 'pioches restantes')
    : human
      ? 'Choisissez une carte dorée'
      : ''
  const [you] = hands
  const preview =
    human && !panel && hovered !== null && you.includes(hovered) ? options(game, hovered)[0] : undefined
  const inspect = human && !draw && hovered !== null && !panel && you.includes(hovered)
  const tip = preview
    ? shotName(preview.move, preview.from) +
      (preview.to ? ' · ' + zones[preview.to] : preview.move === 'joker' ? ' · Mi-court' : '')
    : 'Carte indisponible'
  return (
    <main
      className={reduced ? 'reduced' : ''}
      onPointerDown={() => {
        if (sound) unlock()
      }}
    >
      <Island />
      <Arena face={top} receiver={turn} reduced={reduced} preview={preview} />
      <header>
        <h1>
          <Logo />
        </h1>
        <Score game={game} />
        <nav aria-label="Commandes">
          <button
            className="iconButton"
            aria-label="Collection"
            title="Collection des 53 cartes"
            onClick={() => setPanel('cards')}
          >
            <GalleryHorizontalEnd />
          </button>
          <button
            className="iconButton"
            title={sound ? 'Couper le son' : 'Activer le son'}
            aria-label={sound ? 'Couper le son' : 'Activer le son'}
            onClick={() => {
              if (!sound) {
                unlock()
                chime('click')
              }
              setSound(!sound)
            }}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            className="iconButton"
            aria-label="Historique"
            title="Historique"
            onClick={() => setPanel('log')}
          >
            <History />
          </button>
          <button
            className="iconButton"
            aria-label="Règles du jeu"
            title="Règles du jeu"
            onClick={() => setPanel('rules')}
          >
            <CircleHelp />
          </button>
          <button
            className="iconButton"
            aria-label="Paramètres"
            title="Paramètres"
            onClick={() => setPanel('settings')}
          >
            <Settings />
          </button>
        </nav>
      </header>
      <button
        className="side last"
        onClick={() => setPanel('last')}
        aria-label={'Dernier coup, ' + shotName(top.move, top.from)}
      >
        <span className="caption">Dernier coup</span>
        <div className="played" key={game.pile.length + '-' + top.id}>
          <Card face={top} highlight />
        </div>
      </button>
      <button
        className={'side deck' + (draw ? ' canDraw' : '')}
        aria-label={draw ? 'Piocher' : 'Voir la pioche'}
        onClick={() => (draw ? submit({ type: 'draw' }) : setPanel('pile'))}
      >
        <span className="caption">Pioche</span>
        <div className="stack">
          <Back />
          <Back />
          <Back />
          <div className="count">
            <Layers3 />
            {game.deck.length}
          </div>
        </div>
      </button>
      <section
        className={'status' + (human ? ' active' : '') + (inspect ? ' inspect' : '')}
        aria-live="polite"
      >
        <h2>{inspect ? tip : title}</h2>
        {draw ? (
          <button className="primary draw" onClick={() => submit({ type: 'draw' })}>
            Piocher · {info}
          </button>
        ) : (
          <p>{info}</p>
        )}
      </section>
      <div className="hand" data-size={you.length} aria-label="Votre main">
        {you.map((id, i) => {
          const d = i - (you.length - 1) / 2
          const viable = options(game, id)
          const face = viable[0] ?? cards[id][0]
          const enabled = human && viable.length > 0
          const style = {
            '--angle': d * 2.18 + 'deg',
            '--rise': d * d * 0.69 + '%',
            '--offset': d * 101 + '%',
          } as CSSProperties
          return (
            <button
              key={id}
              disabled={!human}
              style={style}
              onPointerMove={reduced ? undefined : tilt}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered(null)}
              onClick={() => select(id)}
              className={'handCard' + (enabled ? ' playable' : '')}
              aria-label={
                [...new Set(cards[id].map((f) => shotName(f.move, f.from)))].join(' ou ') +
                ', ' +
                (enabled ? 'jouable' : 'indisponible')
              }
            >
              <div className="cardLift">
                <Card face={face} highlight={enabled && hovered === id} />
              </div>
            </button>
          )
        })}
      </div>
      {panel === 'cards' && (
        <Modal title="Les 53 cartes" close={close}>
          <Collection />
        </Modal>
      )}
      {panel === 'rules' && (
        <Modal title="Règles du jeu" close={close}>
          <Rules top={top} />
        </Modal>
      )}
      {panel === 'log' && (
        <Modal title="Historique" close={close}>
          <ol className="history">
            {[...game.history].reverse().map((entry, i) => (
              <li className={entry.move === 'point' ? 'scored' : ''} key={i}>
                <b>{players[entry.player]}</b>
                <span>
                  {entry.move === 'point'
                    ? 'Point marqué'
                    : entry.move === 'draw'
                      ? 'Pioche'
                      : entry.move === 'let'
                        ? 'Let · échange rejoué'
                        : shotName(entry.move, entry.from)}
                </span>
                <span>{entry.score ?? (entry.zone ? zones[entry.zone] : '')}</span>
              </li>
            ))}
          </ol>
        </Modal>
      )}
      {panel === 'settings' && (
        <Modal title="Paramètres" close={close}>
          <label className="option">
            <span>Effets sonores</span>
            <input
              type="checkbox"
              checked={sound}
              onChange={() => {
                unlock()
                setSound(!sound)
              }}
            />
          </label>
          <label className="option">
            <span>Réduire les animations</span>
            <input type="checkbox" checked={reduced} onChange={() => setReduced(!reduced)} />
          </label>
          <label className="option">
            <span>
              Jouer en un clic<small>Si un seul coup est possible sur la carte</small>
            </span>
            <input type="checkbox" checked={quick} onChange={() => setQuick(!quick)} />
          </label>
          <div className="newMatch">
            <h3>Nouvelle partie</h3>
            <div className="scores">
              {formats.map((n) => (
                <button key={n} aria-pressed={goal === n} onClick={() => setGoal(n)}>
                  {n} points
                </button>
              ))}
            </div>
            <button className="primary" onClick={restart}>
              <RotateCcw />
              Recommencer
            </button>
            <small>La partie en cours sera remplacée.</small>
          </div>
        </Modal>
      )}
      {panel === 'last' && (
        <Modal title="Dernier coup" close={close}>
          <div className="review">
            <div className="bigCard">
              <Card face={top} />
            </div>
            <div className="choices">
              <h3>
                {players[other(turn)]} · {shotName(top.move, top.from)}
              </h3>
              {top.to ? (
                <>
                  <p>
                    Départ · <b>{zones[top.from!]}</b>
                  </p>
                  <p>
                    Cible · <b>{zones[top.to]}</b>
                  </p>
                </>
              ) : (
                <p>{effects[top.move as Special]}</p>
              )}
              <button className="secondary" onClick={() => setPanel('rules')}>
                <BookOpen />
                Retours possibles
              </button>
            </div>
          </div>
        </Modal>
      )}
      {panel === 'pile' && (
        <Modal title="Pioche" close={close}>
          <p>
            Il reste <b>{game.deck.length} cartes</b> dans la pioche. Les quatre services circulent dans un
            paquet séparé.
          </p>
          <p>
            Vous pouvez piocher lorsqu’aucune de vos cartes ne permet de renvoyer le volant. Vous avez alors
            jusqu’à trois essais.
          </p>
          <button className="primary" onClick={close}>
            Retour au match
          </button>
        </Modal>
      )}
      {typeof panel === 'number' && (
        <Modal title={'Carte ' + String(printOrder.indexOf(panel) + 1).padStart(2, '0')} close={close}>
          <Review id={panel} game={game} submit={submit} />
        </Modal>
      )}
      {showPoint && panel === null && (
        <Modal
          title={
            phase === 'over'
              ? game.server === 0
                ? 'Victoire !'
                : 'Défaite'
              : phase === 'set'
                ? game.server === 0
                  ? 'Set gagné !'
                  : 'Set perdu'
                : phase === 'let'
                  ? 'Let · On rejoue'
                  : game.server === 0
                    ? 'Point pour vous !'
                    : 'Point pour l’IA'
          }
        >
          <div className="result">
            <p>{game.pointReason}</p>
            <Score game={game} />
            {game.sets.length > 0 && (
              <p>
                Sets {setWins(game.sets).join(' – ')} · {game.sets.map((s) => s.join(' – ')).join(' / ')}
              </p>
            )}
            {phase !== 'over' && (
              <p>
                {game.server === 0
                  ? 'À vous de servir.'
                  : phase === 'let'
                    ? 'L’IA garde le service.'
                    : 'L’IA prend le service.'}
              </p>
            )}
            <button
              className="primary"
              onClick={() => (phase === 'over' ? restart() : submit({ type: 'next' }))}
            >
              {phase === 'over'
                ? 'Rejouer'
                : phase === 'set'
                  ? 'Set suivant'
                  : phase === 'let'
                    ? 'Rejouer l’échange'
                    : 'Échange suivant'}
            </button>
          </div>
        </Modal>
      )}
    </main>
  )
}
export default App
