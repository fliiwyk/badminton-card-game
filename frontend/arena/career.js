// The career changes the opponent and format only. Every stage plays a
// normal best-of-three match with the same deck as free play.
export const circuit = [
  { title: 'Tournoi de Pamiers', rank: 'Pamiers', level: 'beginner', goal: 7 },
  { title: 'Coupe régionale', rank: 'Région', level: 'intermediate', goal: 7 },
  { title: 'Championnat national', rank: 'National', level: 'intermediate', goal: 15 },
  { title: 'Open international', rank: 'International', level: 'expert', goal: 15 },
  { title: 'Championnat du monde', rank: 'Mondial', level: 'expert', goal: 21 },
]

const key = 'badminton-career-v1'
export function careerProgress(storage) {
  let records = []
  let persistent = true
  function read() {
    try {
      const value = JSON.parse(storage().getItem(key) || '[]')
      if (Array.isArray(value) && value.length <= circuit.length && value.every((n) => n === 0 || n === 1)) {
        // A second tab can have progressed in the meantime.
        if (value.length > records.length) records = value
      }
    } catch {
      persistent = false
    }
    return { records: [...records], persistent }
  }
  function finish(index, wins) {
    read()
    if (wins[0] !== 2 || ![0, 1].includes(wins[1]) || index !== records.length || index >= circuit.length)
      return
    records.push(wins[1])
    try {
      storage().setItem(key, JSON.stringify(records))
    } catch {
      persistent = false
    }
  }
  return { read, finish }
}
