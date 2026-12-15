// A column per set, always in player order, including the deciding set.
export function setTable(names, scores) {
  const table = document.createElement('table')
  table.className = 'setTable'
  table.setAttribute('aria-label', 'Score par set')
  const header = table.createTHead().insertRow()
  const heading = (row, label, scope) => {
    const cell = document.createElement('th')
    cell.scope = scope
    cell.textContent = label
    row.append(cell)
  }
  heading(header, 'Joueur', 'col')
  for (let i = 1; i <= 3; i++) heading(header, 'Set ' + i, 'col')
  const body = table.createTBody()
  names.forEach((name, side) => {
    const row = body.insertRow()
    heading(row, name, 'row')
    for (let i = 0; i < 3; i++) {
      const score = scores[i]
      const cell = row.insertCell()
      cell.textContent = score ? score[side] : '–'
      if (score && score[side] > score[1 - side]) cell.className = 'leading'
    }
  })
  return table
}
