import { Suspense } from 'react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import { services, site, solutionAreas } from '../../data/site-content'
import { Button } from '../../components/ui/button'
import { Heading } from '../../components/ui/heading'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Icon } from '../../components/ui/icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'
import { TechIndustries } from './tech-industries'

/** The services grouped by startup stage, with short blurbs written for this page (full copy lives on each service page). */
const groups = [
  {
    id: 'design',
    number: '01',
    title: 'Design',
    text: 'Shape the idea and make it obvious to use.',
    cards: [
      { slug: 'ui-ux-design', text: 'Make your digital product easier to use and more effective.' },
      { slug: 'branding-design', text: 'Become the brand your customers recognise, remember and choose.' },
    ],
  },
  {
    id: 'build',
    number: '02',
    title: 'Build',
    text: 'Turn the design into a product people can use and pay for.',
    cards: [
      { slug: 'ai-powered-solutions', text: 'Reduce repetitive business tasks through intelligent automation.' },
      { slug: 'web-app-development', text: 'Turn your website into a tool for attracting and converting customers, with a mobile experience that brings your business closer to them.' },
      { slug: 'software-development', text: 'Replace disconnected manual processes with software built around your operations.' },
    ],
  },
  {
    id: 'launch',
    number: '03',
    title: 'Launch',
    text: 'Go live with a team keeping everything on track.',
    cards: [
      { slug: 'project-management', text: 'Stay focused on your business while we keep scope, timeline and budget on track.' },
      { slug: 'ecommerce-solutions', text: 'Turn visitors into buyers with a store that makes ordering and paying effortless.' },
    ],
  },
  {
    id: 'grow',
    number: '04',
    title: 'Grow',
    text: 'Bring customers in and keep them coming back.',
    cards: [{ slug: 'marketing-digital', text: 'Put your business in front of the right customers and turn attention into sales.' }],
  },
]

const service = (slug: string) => services.find((item) => item.slug === slug)!

/** One service card: icon tile, title and blurb. Not a link. */
function ServiceItem({ slug, text }: { slug: string; text: string }) {
  const item = service(slug)
  return (
    <div className="flex h-full flex-col gap-5 rounded-xl border border-line bg-raised p-6">
      <span className="inline-flex size-12 items-center justify-center rounded-lg bg-brand/10 text-brand">
        <Icon name={item.icon} size={26} />
      </span>
      <span className="flex flex-col gap-1.5">
        <span className="font-display text-lg font-semibold text-ink">{item.title}</span>
        <span className="text-ink-muted">{text}</span>
      </span>
    </div>
  )
}

export function Component() {
  return (
    <>
      {/* The hero keeps its dark (navy) look in both themes, like every page header, and runs behind the transparent header. */}
      <div data-theme="dark">
      <Section
        tone="band"
        eager
        spacing="none"
        className="-mt-16 pt-30 pb-14 sm:pt-36 sm:pb-16 lg:-mt-20 lg:pt-40"
        aria-labelledby="services-title"
      >
        <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-brand uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />8 services, 1 team
        </p>
        <Heading id="services-title" level={1} size="display" className="mt-5 max-w-3xl text-ink">
          Services built for businesses that want to grow.
        </Heading>
        <p className="text-lead mt-5 max-w-xl text-ink-muted">
          Grouped by where your startup is right now. Pick what you need today and add more as you grow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/contact#brief" size="lg">
            Start a project today
          </Button>
          <Button to="/work" variant="secondary" size="lg">
            See our work
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="text-sm text-ink-muted">Jump to</span>
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-raised px-4 text-sm font-medium text-ink transition-colors hover:border-ink/50"
            >
              <span aria-hidden="true" className="font-serif italic text-brand">
                {group.number}
              </span>
              {group.title}
            </a>
          ))}
        </div>
      </Section>
      </div>

      <Suspense fallback={null}>
        <Section tone="light" aria-label="All services, grouped by stage">
          {groups.map((group, index) => (
            <div
              key={group.id}
              id={group.id}
              className="grid scroll-mt-24 gap-8 border-t border-line py-12 sm:py-14 lg:grid-cols-[1fr_2.2fr] lg:gap-16"
            >
              <Reveal>
                <p aria-hidden="true" className="font-serif text-2xl italic text-brand">
                  {group.number}
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold text-ink sm:text-5xl">{group.title}</h2>
                <p className="mt-3 text-ink-muted">{group.text}</p>
              </Reveal>
              <ul className={`grid gap-4 sm:grid-cols-2 ${group.cards.length > 2 ? 'xl:grid-cols-3' : ''}`}>
                {group.cards.map((card, cardIndex) => (
                  <li key={card.slug} className={group.cards.length === 1 ? 'sm:max-w-sm' : undefined}>
                    <Reveal delay={(index % 2) * 0.05 + cardIndex * 0.07} className="h-full">
                      <ServiceItem slug={card.slug} text={card.text} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* The three solution areas (verbatim client copy): what you can bring us, in plain terms. */}
          <div className="mt-4 border-t border-line pt-12 sm:pt-14">
            <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:items-end">
              <Reveal>
                <Heading level={2}>Solutions we deliver</Heading>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-ink-muted lg:text-right">
                  Whatever stage you are at, most projects fall into one of these.
                </p>
              </Reveal>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {solutionAreas.map((area, index) => (
                <Reveal key={area.title} delay={index * 0.07}>
                  <div className="border-t border-line pt-5">
                    <p aria-hidden="true" className="font-serif text-2xl italic text-brand">
                      {String.fromCharCode(65 + index)}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">{area.title}</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {area.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-ink-muted">
                          <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                            <HugeIcon icon={Tick02Icon} size={12} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Final nudge: always navy, like the support panel on the home page. */}
          <Reveal className="mt-12">
            <div data-theme="dark" className="tone-band rounded-2xl border border-line p-8 sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
                <div className="flex flex-col gap-3">
                  <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Not sure which service you need?</h2>
                  <p className="text-ink-muted">Tell us where your startup is right now and we will suggest where to start.</p>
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

      <Suspense fallback={null}>
        <TechIndustries />
      </Suspense>
    </>
  )
}
