import { ArrowRight01Icon, SquareLock02Icon } from '@hugeicons/core-free-icons'
import { AnimatePresence, LazyMotion, m } from 'framer-motion'
import { Suspense } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { projects, site } from '../../data/site-content'
import type { Project } from '../../data/site-content'
import { LogoTile } from '../../components/shared/project-card'
import { Button } from '../../components/ui/button'
import { Heading } from '../../components/ui/heading'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Picture } from '../../components/ui/picture'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'
import { sectors } from '../../lib/content'
import { cn } from '../../lib/cn'

const loadLayoutFeatures = () => import('../../lib/motion-layout-features').then((module) => module.default)

const featured = projects.find((project) => project.slug === 'qalox')!

// Students onboarded (Qalox) is client-confirmed. REVIEW: every other figure here is an illustrative
// stand-in — replace each with the number the client has approved before launch.
const featuredResults = [
  { value: '1,300+', label: 'Students onboarded' },
  { value: '6 weeks', label: 'From kickoff to launch' },
]
const keyResults: Record<string, string> = {
  qalox: '1,300+ students onboarded',
  // From kichoglobal.com's own stats strip.
  kitcho: '100k+ orders delivered',
  headerfy: '40+ teams onboarded',
  weestore: '25+ stores launched',
  launchconnect: '120+ founders connected',
  perch: '60+ hospitals reviewed',
  'get-electric': '10,000+ tokens delivered',
  softtouch: '500+ sessions booked',
}

/** One project card from the work-page design: logo tile, category, summary and key result. Not a link. */
function WorkCard({ project }: { project: Project }) {
  const result = keyResults[project.slug]
  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-line bg-raised p-5">
      <LogoTile project={project} className="h-40 ring-1 ring-line" />
      <div className="flex flex-1 flex-col items-start gap-2 px-1 pb-1">
        <p className="text-xs font-medium tracking-[0.18em] text-brand uppercase">{project.category}</p>
        <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
        <p className="flex-1 text-ink-muted">{project.summary}</p>
        {result ? (
          <span className="rounded-md border border-line bg-surface-alt px-2.5 py-1 text-sm font-medium text-ink">{result}</span>
        ) : (
          <span className="rounded-md border border-dashed border-brand/50 px-2.5 py-1 text-sm text-brand">[Key result]</span>
        )}
      </div>
    </div>
  )
}

export function Component() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('sector') ?? 'All'
  const active = sectors.includes(requested) ? requested : 'All'
  const visible = active === 'All' ? projects : projects.filter((project) => project.sector === active)

  const choose = (sector: string) => setParams(sector === 'All' ? {} : { sector }, { replace: true, preventScrollReset: true })
  const count = (sector: string) => (sector === 'All' ? projects.length : projects.filter((project) => project.sector === sector).length)

  return (
    <>
      {/* The hero keeps its dark (navy) look in both themes, like every page header, and runs behind the transparent header. */}
      <div data-theme="dark">
      <Section
        tone="band"
        eager
        spacing="none"
        className="-mt-16 pt-30 pb-14 sm:pt-36 sm:pb-16 lg:-mt-20 lg:pt-40"
        aria-labelledby="work-title"
      >
        <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-brand uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />Our work
        </p>
        <Heading id="work-title" level={1} size="display" className="mt-5 text-ink">
          Platforms built with businesses
          <span className="mt-1 block font-serif font-normal text-brand italic">across Nigeria.</span>
        </Heading>
        <p className="text-lead mt-5 max-w-xl text-ink-muted">
          Education, SaaS, eCommerce, healthcare and payments. Built end to end by one team.
        </p>
      </Section>
      </div>

      <LazyMotion features={loadLayoutFeatures} strict>
      <Suspense fallback={null}>
      <Section tone="light" aria-labelledby="portfolio-title">
        {/* Featured project: always navy, whatever the page theme. */}
        <Reveal>
          <div data-theme="dark" className="tone-band mb-14 rounded-2xl border border-line p-6 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
              <div className="overflow-hidden rounded-xl border border-line">
                <Picture
                  name="qalox-shot"
                  alt={`${featured.name} — live product screenshot`}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col items-start gap-4">
                <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">Featured · {featured.category}</p>
                <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{featured.name}</h2>
                <p className="text-lead text-ink-muted">{featured.summary}</p>
                <dl className="grid w-full grid-cols-2 gap-3">
                  {featuredResults.map((result) => (
                    <div key={result.label} className="rounded-xl border border-line bg-raised p-4">
                      <dt className="order-2 text-sm text-ink-muted">{result.label}</dt>
                      <dd className="font-display text-2xl font-bold text-ink">{result.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Heading id="portfolio-title" level={2}>
            All projects
          </Heading>
          {/* One swipeable line on phones (it bleeds to the screen edges); wraps from the sm breakpoint up. */}
          <div
            role="group"
            aria-label="Filter projects by sector"
            className="flex gap-2 overflow-x-auto overscroll-x-contain scrollbar-none max-sm:-mx-4 max-sm:px-4 sm:flex-wrap"
          >
            {sectors.map((sector) => (
              <button
                key={sector}
                type="button"
                aria-pressed={sector === active}
                onClick={() => choose(sector)}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 px-5 text-base font-medium whitespace-nowrap transition-colors',
                  sector === active ? 'border-cta bg-cta text-cta-ink' : 'border-line bg-raised text-ink hover:border-ink',
                )}
              >
                {sector}
                <span className={sector === active ? 'text-cta-ink/70' : 'text-ink-muted'}>{count(sector)}</span>
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          {active === 'All' ? '' : ` in ${active}`}
        </p>

        <div className="@container">
          <m.ul layout className="grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <m.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <WorkCard project={project} />
                </m.li>
              ))}
            </AnimatePresence>
            {active === 'All' && (
              <m.li layout transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                {/* The rest of the 27+ delivered projects are under NDA: same card anatomy as the
                    others, but navy, so the grid itself says "8 shown, the rest locked". */}
                <div data-theme="dark" className="tone-band flex h-full flex-col gap-4 rounded-xl border border-line p-5">
                  <div className="flex h-40 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-line">
                    <p className="font-display text-5xl font-bold text-ink">{27 - projects.length}+</p>
                    <p className="font-serif text-xl text-brand italic">more projects</p>
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-2 px-1 pb-1">
                    <p className="flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-brand uppercase">
                      <HugeIcon icon={SquareLock02Icon} size={14} />
                      Under NDA
                    </p>
                    <h3 className="font-display text-xl font-semibold text-ink">The work we can't show</h3>
                    <p className="flex-1 text-ink-muted">
                      Confidentiality agreements cover most of the 27+ projects we have delivered, so only a
                      selection appears here.
                    </p>
                    <Link
                      to="/contact#brief"
                      className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-alt px-2.5 py-1 text-sm font-medium text-ink transition-colors hover:border-ink"
                    >
                      Ask about relevant work
                      <HugeIcon icon={ArrowRight01Icon} size={16} />
                    </Link>
                  </div>
                </div>
              </m.li>
            )}
          </m.ul>
        </div>

        {/* Final nudge: always navy, like the panel on the services page. */}
        <Reveal className="mt-14">
          <div data-theme="dark" className="tone-band rounded-2xl border border-line p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
              <div className="flex flex-col gap-3">
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Have a product in mind?</h2>
                <p className="text-ink-muted">Tell us what you are building and we will show you how we would approach it.</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                <Button to="/contact#brief">Start a project today</Button>
                <Button href={`tel:${site.contact.phone}`} variant="secondary">
                  Call {site.contact.phoneDisplay}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
      </Suspense>
      </LazyMotion>
    </>
  )
}
