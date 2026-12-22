import { useRef } from 'react'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'

interface TiltCardProps {
  children: ReactNode
  /** Layout classes for the card's box (size, radius). They go on a static wrapper; the tilted layer inside fills it. */
  className?: string
  /** Maximum tilt in degrees. */
  max?: number
}

const initial = { '--rx': '0deg', '--ry': '0deg' } as CSSProperties

/**
 * CSS-3D tilt that follows the mouse. It only writes two CSS custom properties (see .tilt in index.css),
 * so idle cards cost nothing. Touch, keyboard and reduced-motion users get the static card.
 *
 * The pointer is tracked on a static wrapper and only the layer inside it tilts. Tracking the tilted layer itself
 * made the tilt flicker: a tilted card's near edge recedes from the pointer, so a pointer resting close to an edge
 * kept falling outside the card, which then snapped flat, which brought the edge back under the pointer.
 */
export function TiltCard({ children, className, max = 7 }: TiltCardProps) {
  const card = useRef<HTMLDivElement>(null)

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = card.current
    if (!element || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    // The tilted layer overshoots the wrapper by a few pixels. A pointer that lands in that sliver (a single big jump
    // can) is outside the card, so treat it as leaving instead of tilting further and never getting a pointerleave.
    if (x < 0 || x > 1 || y < 0 || y > 1) {
      element.removeAttribute('data-tilting')
      return
    }
    element.style.setProperty('--rx', `${((0.5 - y) * 2 * max).toFixed(2)}deg`)
    element.style.setProperty('--ry', `${((x - 0.5) * 2 * max).toFixed(2)}deg`)
    element.setAttribute('data-tilting', '')
  }

  const onLeave = () => card.current?.removeAttribute('data-tilting')

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className={className}>
      <div ref={card} className="tilt h-full rounded-[inherit]" style={initial}>
        {children}
      </div>
    </div>
  )
}
