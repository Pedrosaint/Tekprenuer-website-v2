import { industries, projects, technologies } from '../../data/site-content'
import type { IconKey } from '../../data/site-content'
import { TechOrbit } from '../../components/shared/tech-orbit'
import { Icon } from '../../components/ui/icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

/** Industry -> the project we built there (a slug into `projects`), or null while an example is still owed. */
const built: { label: string; icon: IconKey; project: string | null }[] = [
  { label: 'Startups & venture', icon: 'rocket', project: 'launchconnect' },
  { label: 'Healthcare & wellness', icon: 'healthcare', project: 'perch' },
  { label: 'Utilities & payments', icon: 'utilities', project: 'get-electric' },
  { label: 'Education', icon: 'education', project: 'qalox' },
  { label: 'eCommerce & retail', icon: 'cart', project: 'weestore' },
  // Was "Property & community" with a placeholder; the client has no project there yet, so show a real one instead.
  { label: 'SaaS & digital products', icon: 'cpu', project: 'headerfy' },
]

const projectFor = (slug: string | null) => projects.find((item) => item.slug === slug)

/** Who we build for: the six industries with the project built in each, and the tools panel with the orbit animation. */
export function TechIndustries() {
  return (
    <Section tone="alt" aria-labelledby="who-title">
      <div className="mb-12 grid gap-8 sm:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
        <Reveal>
          <h2 id="who-title" className="text-7xl leading-none sm:text-8xl">
            <span className="block font-display font-bold text-ink">Who</span>
            <span className="mt-2 block font-serif italic text-brand">we build for.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-3 lg:pb-2">
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Modern tools, applied across real industries.
          </p>
          <p className="text-lead text-ink-muted">Six industries we have built for, and the tools we use to do it.</p>
        </Reveal>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {built.map((industry, index) => {
          const project = projectFor(industry.project)
          return (
            <li key={industry.label}>
              <Reveal delay={(index % 3) * 0.07} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-xl border border-line bg-raised p-6">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon name={industry.icon} size={26} />
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <h3 className="font-display text-lg font-semibold text-ink">{industry.label}</h3>
                    {project ? (
                      <p className="text-ink-muted">
                        We built <span className="font-medium text-ink">{project.name}</span>
                      </p>
                    ) : (
                      <span className="inline-flex w-fit rounded-md border border-dashed border-brand/50 px-2.5 py-1 text-sm text-brand">
                        [Example project]
                      </span>
                    )}
                  </span>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>

      {/* The tools panel keeps the interactive orbit (drag to spin) as the technologies display. */}
      <Reveal className="mt-10">
        <div className="rounded-2xl border border-line bg-raised p-6 sm:p-8">
          <div className="grid gap-3 lg:grid-cols-2 lg:items-end">
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">Our tools</h3>
            <p className="text-ink-muted lg:text-right">We choose technology to fit your goals, not the other way round.</p>
          </div>
          <TechOrbit technologies={technologies} industries={industries} className="mt-4" />
        </div>
      </Reveal>
    </Section>
  )
}
