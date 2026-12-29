import type { Move, Special, Zone } from './engine'
export const label = {
  short_serv: 'Service court',
  long_serv: 'Service long',
  drop: 'Amorti',
  netDrop: 'Contre-amorti',
  spin: 'Spin',
  clear: 'Dégagé',
  lob: 'Lob',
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
  challenge: 'Challenge',
  joker: 'Joker',
} satisfies Record<Move, string>
export const effects: Record<Special, string> = {
  winPoint:
    'Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.',
  calledOut:
    'Contrez un coup accompagné de Point gagnant ou la carte Smash gagnant. Vous devez déjà avoir OUT en main. Vous marquez et prenez le service.',
  challenge:
    'Contestez un coup technique ordinaire. L’arbitre répond au hasard, une chance sur deux. OUT, vous marquez. IN, votre adversaire marque.',
  winningSmash:
    'Sur un dégagé, un lob, un lift, une défense ou un service long, vous marquez sauf si l’adversaire joue Challenge OUT.',
  serveOut: 'Le service adverse finit dans le filet. Vous marquez le point et prenez le service.',
  joker:
    'Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit.',
}

export function shotName(move: Move, _from?: Zone, winPoint?: number) {
  const name = label[move]
  if (winPoint === undefined) return name
  return name + (move === 'defense' || move === 'attack' ? ' gagnante' : ' gagnant')
}
export const family = label
