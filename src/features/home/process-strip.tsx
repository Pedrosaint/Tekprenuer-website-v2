import { Tick02Icon } from '@hugeicons/core-free-icons'
import { process } from '../../data/site-content'
import { Button } from '../../components/ui/button'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

/** Short duration chips for the stepper; the full wording lives in `process[].timeline`. */
const durations: Record<string, string> = {
  design: '3–7 days',
  development: '2–6 weeks',
  launch: '2–5 days',
  growth: 'Ongoing',
}

/** How we work: a four-step stepper with numbered circles, what you get at each step, and indicative durations. */
export function ProcessStrip() {
  return (
    <Section tone="alt" aria-labelledby="process-title">
      <div className="mb-12 grid gap-8 sm:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
        <Reveal>
          <h2 id="process-title" className="text-7xl leading-none sm:text-8xl">
            <span className="block font-display font-bold text-ink">How</span>
            <span className="mt-2 block font-serif italic text-brand">we work.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-3 lg:pb-2">
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            From idea to launch in as little as 3 weeks.
          </p>
          <p className="text-lead text-ink-muted">
            Our AI-accelerated workflow moves fast without cutting corners — a clear path with regular demos, so you
            always know where your project stands.
          </p>
        </Reveal>
      </div>

      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {process.map((phase, index) => {
          const last = index === process.length - 1
          return (
            <li key={phase.slug} className="relative">
              <Reveal delay={index * 0.08} className="flex h-full flex-col gap-4">
                <div className="relative flex items-center">
                  <span
                    className={`inline-flex size-12 items-center justify-center rounded-full font-display text-lg font-bold ${
                      last ? 'bg-brand text-white' : 'bg-ink text-surface'
                    }`}
                  >
                    {phase.step}
                  </span>
                  {/* The line towards the next step; hidden on the final one. */}
                  {!last && <span aria-hidden="true" className="ml-4 hidden h-px flex-1 bg-line lg:block" />}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink">{phase.title}</h3>
                  <p className="text-ink-muted">{phase.summary}</p>
                </div>
                <div className="flex flex-col gap-2.5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-ink uppercase">You get</p>
                  <ul className="flex flex-col gap-2">
                    {phase.youGet.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <span className="mt-0.5 inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                          <HugeIcon icon={Tick02Icon} size={11} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-auto inline-flex w-fit items-center rounded-full border border-dashed border-line px-3.5 py-1.5 text-sm text-ink-muted">
                  {durations[phase.slug] ?? phase.timeline}
                </span>
              </Reveal>
            </li>
          )
        })}
      </ol>

      <div className="mt-12 flex justify-center">
        <Button to="/process" variant="secondary" arrow>
          See our full process
        </Button>
      </div>
    </Section>
  )
}
