import { newGame, play, cards, step } from '../src/game/engine'

export const lessons = [
  {
    title: 'L’amorti',
    task: 'Le service arrive au fond à droite. Choisissez Lob / Amorti et renvoyez le volant juste derrière le filet.',
    hint: 'Jouez un amorti au filet',
    move: 'drop',
    answer:
      'Le volant a franchi le filet et il est retombé tout près. Suivez toujours le tracé qui part de la zone de réception.',
  },
  {
    title: 'Le slice gagnant',
    task: 'Choisissez Slice, cochez « Ajouter Point gagnant » et jouez les deux cartes ensemble.',
    hint: 'Associez Slice et Point gagnant',
    move: 'slice',
    answer: 'Les deux cartes forment un seul coup. L’ordinateur n’avait aucun Challenge OUT pour le contrer.',
  },
  {
    title: 'Le contre',
    task: 'L’ordinateur a ajouté Point gagnant à son lift. Vous avez déjà la seule carte qui peut la contrer. À vous de la trouver.',
    hint: 'Contrez le lift gagnant',
    move: 'calledOut',
    answer:
      'Challenge OUT annule le coup gagnant et vous donne le point. Il faut déjà avoir cette carte en main.',
  },
]

// Deal from the real pack and use the normal reducer for the two setup shots.
export function dealLesson(index) {
  let g = newGame(5, true)
  const reserve = [...g.hands[1], ...g.deck]
  g.hands[1] = [10, 7, 8, 11, 14, 18, 47]
  g.deck = reserve.filter((id) => !g.hands[1].includes(id))
  if (index === 2) {
    g.deck[g.deck.indexOf(49)] = 46
    g.hands[0][5] = 49
    g = step(g, play(cards[16][1]))
    g = step(g, play(cards[10][0], 47))
  }
  return g
}
export function solves(index, shot) {
  return shot.move === lessons[index].move && (index === 1) === (shot.winPoint !== undefined)
}
