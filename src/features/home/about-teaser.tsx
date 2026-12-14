import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { Link } from 'react-router-dom'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

/** The four phases, with one-line blurbs written for this section (fuller copy lives on /process). */
const phases = [
  { title: 'Design', text: 'Research, UX and interfaces your users understand first time.' },
  { title: 'Development', text: 'Web, mobile and software built to hold up as you scale.' },
  { title: 'Launch', text: 'Ship, test and get the product in front of your first users.' },
  { title: 'Growth', text: 'Automate, measure and keep improving once customers arrive.' },
]

/** Who-we-are teaser: an editorial two-line headline ("Who / we are.") beside a ruled list of the four phases. */
export function AboutTeaser() {
  return (
    <Section tone="light" aria-labelledby="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="flex flex-col items-start gap-6">
          <h2 id="about-title" className="text-7xl leading-none sm:text-8xl">
            <span className="block font-display font-bold text-ink">Who</span>
            <span className="mt-2 block font-serif italic text-brand">we are.</span>
          </h2>
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            The product team founders launch with.
          </p>
          <p className="text-lead text-ink-muted">
            Tekprenuers partners with founders and growing businesses to design and build scalable digital products
            that drive real growth.
          </p>
          <Link
            to="/about"
            className="group inline-flex min-h-11 items-center gap-2 text-lg font-medium text-brand hover:text-ink"
          >
            More about Tekprenuers
            <HugeIcon icon={ArrowRight01Icon} size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="flex flex-col">
            {phases.map((phase, index) => (
              <li key={phase.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-6 last:border-b sm:gap-6">
                <span aria-hidden="true" className="font-serif text-2xl italic text-brand">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-xl font-semibold text-ink">{phase.title}</h3>
                  <p className="text-ink-muted">{phase.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
