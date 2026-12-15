import type { Move, Special, Zone } from './engine'
export const label = {
  short_serv: 'Service court',
  long_serv: 'Service long',
  drop: 'Amorti',
  clear: 'Dégagé',
  lift: 'Lift',
  block: 'Bloc',
  smash: 'Smash',
  defense: 'Défense',
  drive: 'Mi-court',
  rush: 'Rush',
  slice: 'Slice',
  attack: 'Attaque',
  serveOut: 'Faute de service',
  winningSmash: 'Smash gagnant',
  winPoint: 'Point gagnant',
  calledOut: 'Challenge OUT',
  joker: 'Joker',
} satisfies Record<Move, string>
export const effects: Record<Special, string> = {
  winPoint:
    'Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.',
  calledOut:
    'Contestez un coup technique ordinaire ou accompagné de Point gagnant. Vous marquez et prenez le service.',
  winningSmash:
    'Sur un dégagé, un lob, un lift, une défense ou un service long, cette carte donne immédiatement le point.',
  serveOut: 'Le service adverse finit dans le filet. Vous marquez le point et prenez le service.',
  joker:
    'Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit.',
}

// Two pairs of names in the printed deck share the same response rules.
export function shotName(move: Move, from?: Zone, winPoint?: number) {
  const name =
    move === 'drop' && from?.startsWith('short')
      ? 'Contre-amorti'
      : move === 'clear' && from?.startsWith('mid')
        ? 'Lob'
        : label[move]
  if (winPoint === undefined) return name
  return name + (move === 'defense' || move === 'attack' ? ' gagnante' : ' gagnant')
}
export const family = { ...label, drop: 'Amorti ou contre-amorti', clear: 'Dégagé ou lob' }
