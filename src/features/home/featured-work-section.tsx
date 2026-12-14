import { WorkCarousel } from '../../components/shared/work-carousel'
import { Picture } from '../../components/ui/picture'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'
import { projects } from '../../data/site-content'

const featured = projects.find((project) => project.slug === 'qalox')!
const rest = projects.filter((project) => project.slug !== featured.slug)

// Students onboarded is client-confirmed (1,300). REVIEW: the launch-time figure is still an illustrative stand-in.
const results = [
  { value: '1,300+', label: 'Students onboarded' },
  { value: '6 weeks', label: 'From kickoff to launch' },
]

/** Our work: an editorial header, the featured Qalox project (live screenshot + results), then the project carousel. */
export function FeaturedWorkSection() {
  return (
    <Section tone="band" aria-labelledby="work-title">
      <div className="mb-12 grid gap-8 sm:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
        <Reveal>
          <h2 id="work-title" className="text-7xl leading-none sm:text-8xl">
            <span className="block font-display font-bold text-ink">Our</span>
            <span className="mt-2 block font-serif italic text-brand">work.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-3 lg:pb-2">
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Platforms we have helped businesses bring to life.
          </p>
          <p className="text-lead text-ink-muted">
            Products built with businesses across education, startups and healthcare.
          </p>
        </Reveal>
      </div>

      {/* Featured project */}
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line">
            <Picture
              name="qalox-shot"
              alt={`${featured.name} — live product screenshot`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="size-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col items-start gap-4">
          <span className="inline-flex items-center rounded-full bg-white px-5 py-2.5">
            <Picture name={featured.logo} alt="" sizes="120px" className="h-auto max-h-7 w-auto object-contain" />
          </span>
          <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">Featured · {featured.category}</p>
          <h3 className="font-display text-3xl font-bold text-ink sm:text-4xl">{featured.name}</h3>
          <p className="text-lead text-ink-muted">{featured.summary}</p>
          <dl className="grid w-full grid-cols-2 gap-3">
            {results.map((result) => (
              <div key={result.label} className="rounded-xl border border-line bg-raised p-4">
                <dt className="order-2 text-sm text-ink-muted">{result.label}</dt>
                <dd className="font-display text-2xl font-bold text-ink">{result.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Every other project, in the carousel */}
      <div className="mt-12">
        <WorkCarousel projects={rest} />
      </div>
    </Section>
  )
}
