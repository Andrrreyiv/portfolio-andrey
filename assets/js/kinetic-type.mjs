const owners = new WeakMap()

// One plain text node. The animation never owns the value.
export function kineticType(layer) {
  if (!layer?.matches?.('span[data-kinetic-type]') || layer.childElementCount)
    throw new TypeError('Expected a dedicated span[data-kinetic-type] with plain text')
  owners.get(layer)?.destroy()
  const view = layer.ownerDocument.defaultView
  const motion = view?.matchMedia?.('(prefers-reduced-motion: no-preference)')
  let effect, revision = 0, closed = false

  function stop() {
    effect?.cancel()
    effect = undefined
  }
  function onMotionChange() { if (!motion.matches) stop() }
  motion?.addEventListener?.('change', onMotionChange)

  function set(value, { instant = false } = {}) {
    if (closed) return false
    const text = String(value ?? '')
    ++revision
    if (text === layer.textContent) {
      if (instant) stop()
      return true
    }
    stop()
    layer.textContent = text
    if (text && !instant && motion?.matches && motion.addEventListener &&
        layer.animate && view.CSS?.supports('clip-path', 'inset(0)')) {
      try {
        effect = layer.animate([
          { clipPath: 'inset(85% -.12em 0)', transform: 'translateY(.16em)' },
          { clipPath: 'inset(-.12em)', transform: 'translateY(0)' }
        ], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' })
      } catch {
        // A partial WAAPI implementation still leaves the new text visible.
      }
    }
    return true
  }

  // Reserve a single commit before starting asynchronous work.
  function reserve() {
    const ticket = ++revision
    return (value, options) => ticket === revision && set(value, options)
  }
  function cancel() {
    ++revision
    stop()
  }
  function destroy() {
    if (closed) return
    closed = true
    cancel()
    motion?.removeEventListener?.('change', onMotionChange)
    owners.delete(layer)
  }
  const controller = { set, reserve, cancel, destroy }
  owners.set(layer, controller)
  return controller
}
