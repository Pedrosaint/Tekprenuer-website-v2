import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../data/site-content'
import { cn } from '../../lib/cn'
import { LogoTile } from './project-card'

// Shown until the real number of pages is measured in the browser (3 cards per page on desktop).
const FIRST_RENDER_PAGES = 3
const AUTOPLAY_MS = 5000
// How long autoplay stays put after the visitor touches, clicks or presses a key in the carousel.
const HOLD_MS = 8000

/** One compact project card from the "Our work" design: logo tile on the left, category, name and summary beside it. */
function WorkSlide({ project, index, total }: { project: Project; index: number; total: number }) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      className="flex w-full shrink-0 snap-start px-3 md:w-1/2"
    >
      {/* Display only, not a link: the cards present the work without leading anywhere. */}
      <div className="grid w-full grid-cols-[7.5rem_1fr] items-center gap-5 rounded-xl border border-line bg-raised p-5 sm:grid-cols-[9rem_1fr]">
        <LogoTile project={project} className="h-28 ring-1 ring-line sm:h-32" />
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-medium tracking-[0.18em] text-brand uppercase">{project.category}</p>
          <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
          <p className="text-ink-muted">{project.summary}</p>
        </div>
      </div>
    </div>
  )
}

/**
 * The home portfolio carousel: the compact "Our work" cards on a native scroll-snap track with dots (no arrow
 * buttons). It can be swiped, scrolled and tabbed through; it also advances by itself every few seconds (mouse hover
 * does not stop it), holds for a while after a touch, click or key press and while a keyboard user is focused inside
 * it, and never auto-advances for reduced motion.
 */
export function WorkCarousel({ projects }: { projects: readonly Project[] }) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(FIRST_RENDER_PAGES)

  const measure = (element: HTMLDivElement) => {
    const width = element.clientWidth
    if (!width) return
    setPages(Math.max(1, Math.ceil(element.scrollWidth / width - 0.05)))
    setPage(Math.round(element.scrollLeft / width))
  }

  const goTo = (target: number) => {
    const element = track.current
    if (!element) return
    const width = element.clientWidth
    const count = Math.max(1, Math.ceil(element.scrollWidth / width - 0.05))
    const wrapped = ((target % count) + count) % count
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ left: Math.min(wrapped * width, element.scrollWidth - width), behavior: reduced ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const element = track.current
    const wrapper = root.current
    if (!element || !wrapper) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let holdUntil = 0
    let keyboardFocus = false
    let visible = false
    let frame = 0

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => measure(element))
    }
    // A touch, click or key press holds the autoplay briefly. Hovering does not, and a clicked dot that keeps focus
    // must not freeze it for good, so only keyboard focus (:focus-visible) pauses it for as long as it stays there.
    const hold = () => {
      holdUntil = performance.now() + HOLD_MS
    }
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) keyboardFocus = true
    }
    const onFocusOut = () => {
      keyboardFocus = false
    }

    const resize = new ResizeObserver(() => measure(element))
    const intersect = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
    })
    resize.observe(element)
    intersect.observe(wrapper)
    element.addEventListener('scroll', onScroll, { passive: true })
    for (const name of ['pointerdown', 'touchstart', 'keydown'] as const) wrapper.addEventListener(name, hold, { passive: true })
    wrapper.addEventListener('focusin', onFocusIn)
    wrapper.addEventListener('focusout', onFocusOut)

    const timer = reduced
      ? undefined
      : window.setInterval(() => {
          if (keyboardFocus || performance.now() < holdUntil || !visible || document.hidden) return
          const width = element.clientWidth
          const count = Math.max(1, Math.ceil(element.scrollWidth / width - 0.05))
          const next = (Math.round(element.scrollLeft / width) + 1) % count
          element.scrollTo({ left: Math.min(next * width, element.scrollWidth - width), behavior: 'smooth' })
        }, AUTOPLAY_MS)

    return () => {
      cancelAnimationFrame(frame)
      if (timer !== undefined) window.clearInterval(timer)
      resize.disconnect()
      intersect.disconnect()
      element.removeEventListener('scroll', onScroll)
      for (const name of ['pointerdown', 'touchstart', 'keydown'] as const) wrapper.removeEventListener(name, hold)
      wrapper.removeEventListener('focusin', onFocusIn)
      wrapper.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  return (
    <div ref={root} role="region" aria-roledescription="carousel" aria-label="More projects" className="relative">
      <div ref={track} className="-mx-3 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scrollbar-none">
        {projects.map((project, index) => (
          <WorkSlide key={project.slug} project={project} index={index} total={projects.length} />
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center">
        {Array.from({ length: pages }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show page ${index + 1} of ${pages}`}
            aria-current={index === page}
            onClick={() => goTo(index)}
            className="flex h-6 min-w-6 items-center justify-center px-1"
          >
            <span
              aria-hidden="true"
              className={cn('block h-2 rounded-full transition-all duration-300', index === page ? 'w-10 bg-brand' : 'w-2 bg-ink/25')}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
