import { levels } from '../src/game/opponent'

// Keep the choice local to this dialog until a match format is confirmed.
export function difficultyPicker(parent, initial) {
  const field = document.createElement('fieldset')
  field.className = 'difficulty'
  const title = document.createElement('legend')
  title.className = 'modeNote'
  title.textContent = 'Niveau de l’ordinateur'
  const choices = document.createElement('div')
  const detail = document.createElement('p')
  detail.setAttribute('aria-live', 'polite')
  field.append(title, choices, detail)
  parent.append(field)
  let selected
  function choose(key) {
    selected = key
    for (const button of choices.children)
      button.setAttribute('aria-pressed', String(button.dataset.level === selected))
    detail.textContent = levels[selected].detail
  }
  for (const [key, level] of Object.entries(levels)) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'sub'
    button.dataset.level = key
    button.textContent = level.name
    button.onclick = () => choose(key)
    choices.append(button)
  }
  choose(initial)
  return () => selected
}
