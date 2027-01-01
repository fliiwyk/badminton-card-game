// A phone in full screen reports the room taken by its camera and its home bar.
// Everywhere else the four values are zero and the table keeps its exact place.
export function watchEdges(onChange) {
  const probe = document.createElement('div')
  probe.id = 'safeArea'
  document.body.append(probe)
  const read = () => {
    const { paddingTop, paddingBottom, paddingLeft, paddingRight } = getComputedStyle(probe)
    const [top, bottom, left, right] = [paddingTop, paddingBottom, paddingLeft, paddingRight].map(parseFloat)
    // Equal margins keep the court in the middle when the camera is on one side.
    return { top, bottom, side: Math.max(left, right) }
  }
  // Some phones send the values just after the resize event.
  new ResizeObserver(onChange).observe(probe, { box: 'border-box' })
  return read
}

export function usableScreen(width, height, { top, bottom, side }) {
  return { width: width - 2 * side, height: height - top - bottom }
}

// Extend the board around the usable screen, so the gym still fills the glass.
export function frameBoard({ boardWidth, baseHeight }, screen, { top, bottom, side }) {
  const unit = Math.min(screen.width / boardWidth, screen.height / baseHeight)
  return {
    unit,
    midY: (baseHeight + (bottom - top) / unit) / 2,
    viewBox: [
      800 - boardWidth / 2 - side / unit,
      -top / unit,
      boardWidth + (2 * side) / unit,
      baseHeight + (top + bottom) / unit,
    ].join(' '),
  }
}
