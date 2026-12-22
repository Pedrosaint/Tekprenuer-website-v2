import { m, useScroll, useSpring } from 'framer-motion'
import { Clock01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Suspense } from 'react'
import { useRef } from 'react'
import { process, site } from '../../data/site-content'
import { CtaBand } from '../../components/shared/cta-band'
import { Badge } from '../../components/ui/badge'
import { Heading } from '../../components/ui/heading'
import { Picture } from '../../components/ui/picture'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'
import { TiltCard } from '../../components/ui/tilt-card'
import { cn } from '../../lib/cn'

/** Short duration labels for the hero timeline; the full wording lives in `process[].timeline`. */
const durations: Record<string, string> = {
  design: '3–7 days',
  development: '2–6 weeks',
  launch: '2–5 days',
  growth: 'Ongoing, monthly',
}

function Checklist({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <Heading level={3} size="h4" className="text-ink">
        {title}
      </Heading>
      <ul className="flex flex-col gap-2.5">
        {items.map((entry) => (
          // wrap-anywhere lets a long word ("documentation") break on a narrow screen with enlarged text instead of poking out of the list.
          <li key={entry} className="flex items-start gap-3 text-ink-muted wrap-anywhere">
            <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
              <HugeIcon icon={Tick02Icon} size={12} strokeWidth={3} />
            </span>
            {entry}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Component() {
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 70%', 'end 70%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <>
      {/* The hero keeps its dark (navy) look in both themes, like the home hero, and runs behind the transparent header. */}
      <div data-theme="dark">
        <Section
          tone="band"
          eager
          spacing="none"
          className="-mt-16 pt-30 pb-16 sm:pt-36 sm:pb-20 lg:-mt-20 lg:pt-40"
          aria-labelledby="process-title"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-brand uppercase">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />How we work
              </p>
              <Heading id="process-title" level={1} size="display" className="mt-5 text-ink">
                No guesswork. <span className="font-serif font-normal text-brand italic">Just four clear phases.</span>
              </Heading>
              <p className="text-lead mt-5 max-w-xl text-ink-muted">
                What happens in each phase, what you get and how long it typically takes. With our AI-accelerated
                workflow, most projects go from idea to launch in 3 to 8 weeks.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-raised p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">Indicative timeline</p>
              <ol className="mt-4">
                {process.map((phase) => (
                  <li
                    key={phase.slug}
                    className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-t border-line py-4 first:border-t-0"
                  >
                    <span aria-hidden="true" className="font-serif text-lg italic text-brand">
                      {String(phase.step).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg font-semibold text-ink">{phase.title}</span>
                    <span className="text-sm text-ink-muted">{durations[phase.slug] ?? phase.timeline}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>
      </div>

      <Suspense fallback={null}>
      <Section tone="light" aria-label="Process phases">
        <ol ref={track} className="relative flex flex-col gap-16 lg:gap-24">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-6 hidden w-px bg-line lg:left-1/2 lg:block" />
          <m.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-0 bottom-0 left-6 hidden w-px origin-top bg-brand lg:left-1/2 lg:block"
          />
          {process.map((phase, index) => {
            const flip = index % 2 === 1
            return (
              <li key={phase.slug} className="relative">
                {/* grid-cols-1 is a minmax(0, 1fr) track: without it the track grows to fit the widest unbreakable word (Development at 200% text) and drags the card and copy past the screen. */}
                <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-24">
                  <div className={cn('flex justify-center', flip && 'lg:order-2')}>
                    {/* Capped, not fixed, so the card shrinks with its column instead of overflowing it when text is enlarged. */}
                    <TiltCard className="w-full max-w-72 rounded-panel sm:max-w-96" max={10}>
                      {/* The artwork is drawn on white, so the card stays white in both themes. */}
                      <div className="aspect-square w-full overflow-hidden rounded-xl border border-line bg-white">
                        {/* The first card can be the largest thing in view on a tall desktop screen, so it must not wait to be lazy-loaded. */}
                        <Picture
                          name={phase.illustration}
                          alt=""
                          sizes="(min-width: 40rem) 24rem, min(18rem, calc(100vw - 2rem))"
                          priority={index === 0}
                          className="size-full object-cover"
                        />
                      </div>
                    </TiltCard>
                  </div>
                  <div className={cn('flex flex-col gap-5', flip && 'lg:order-1')}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span aria-hidden="true" className="font-serif text-4xl text-brand italic">
                        {String(phase.step).padStart(2, '0')}
                      </span>
                      <Badge tone="accent">
                        <HugeIcon icon={Clock01Icon} size={14} />
                        {phase.timeline}
                      </Badge>
                    </div>
                    <Heading level={2} className="wrap-break-word">
                      {phase.title}
                    </Heading>
                    <p className="text-lead text-ink-muted">{phase.summary}</p>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <Checklist title="What happens" items={phase.happens} />
                      <Checklist title="What you get" items={phase.youGet} />
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
        <p className="mx-auto mt-16 text-center lg:w-3/5 text-sm text-ink-muted">
          Timelines are indicative and depend on scope and how quickly feedback comes back. You will get a project-specific plan
          in your proposal. {site.support.policy}
        </p>
      </Section>
      </Suspense>
      <Suspense fallback={null}>
      <CtaBand />
      </Suspense>
    </>
  )
}
