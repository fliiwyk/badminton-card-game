import './themes.css'

const themes = {
  violet: 'Violet',
  red: 'Rouge',
  blue: 'Bleu',
  jade: 'Jade',
}

export function setTheme(id) {
  const theme = Object.hasOwn(themes, id) ? id : 'violet'
  document.documentElement.dataset.theme = theme
  return theme
}

export function themePicker(current, select) {
  const box = document.createElement('div')
  box.className = 'themePicker'
  box.setAttribute('role', 'group')
  box.setAttribute('aria-label', 'Couleur du club')
  for (const [id, title] of Object.entries(themes)) {
    const swatch = document.createElement('button')
    swatch.type = 'button'
    swatch.dataset.theme = id
    swatch.setAttribute('aria-pressed', String(id === current))
    swatch.textContent = title
    swatch.onclick = () => {
      select(setTheme(id))
      for (const option of box.children) option.setAttribute('aria-pressed', String(option === swatch))
    }
    box.append(swatch)
  }
  return box
}
