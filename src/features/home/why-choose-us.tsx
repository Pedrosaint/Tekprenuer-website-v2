import { Link } from 'react-router-dom'
import { Call02Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { site } from '../../data/site-content'
import { whatsappHref } from '../../lib/contact'
import { Button } from '../../components/ui/button'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

/** The four reasons, with copy from the approved design. */
const reasons = [
  { title: 'Working software, early and often', text: 'We build in short iterations with regular demos, so you always know where your project stands.' },
  { title: 'One team for the whole journey', text: 'Design, development, launch and growth under one roof. No juggling vendors or rebriefing a new team.' },
  { title: 'Support when you need it', text: 'Retained clients get priority support 24/7. Everyone else reaches us 9am to 5pm, Monday to Saturday (WAT).' },
  { title: 'We stay after launch', text: 'We help you learn from real usage and keep improving, instead of handing over and disappearing.' },
]

/** Why choose us: an editorial header, a ruled 2x2 list of reasons, and a navy support panel with call/WhatsApp actions. */
export function WhyChooseUs() {
  return (
    <Section tone="light" aria-labelledby="why-title">
      <div className="mb-12 grid gap-8 sm:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
        <Reveal>
          <h2 id="why-title" className="text-7xl leading-none sm:text-8xl">
            <span className="block font-display font-bold text-ink">Why</span>
            <span className="mt-2 block font-serif italic text-brand">choose us.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-3 lg:pb-2">
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Technology partners who care about your outcome.
          </p>
          <p className="text-lead text-ink-muted">Here is what that looks like in practice.</p>
        </Reveal>
      </div>

      <ul className="grid gap-x-16 sm:grid-cols-2">
        {reasons.map((reason, index) => (
          <li key={reason.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-6 sm:gap-6">
            <span aria-hidden="true" className="font-serif text-2xl italic text-brand">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display text-xl font-semibold text-ink">{reason.title}</h3>
              <p className="text-ink-muted">{reason.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Support panel: always navy (its own dark island), whatever the page theme. */}
      <Reveal className="mt-12">
        {/* The border keeps the panel visible in dark mode, where its navy nearly matches the page background. */}
        <div data-theme="dark" className="tone-band rounded-2xl border border-line p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">Got a question before you start?</h3>
              <p className="text-ink-muted">
                Call or message us 9am to 5pm, Monday to Saturday (WAT). Retained clients get priority support 24/7.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:justify-end">
              <Button href={`tel:${site.contact.phone}`} icon={<HugeIcon icon={Call02Icon} size={18} />}>
                Call {site.contact.phoneDisplay}
              </Button>
              <Button
                href={whatsappHref(site.contact.whatsappWelcome)}
                variant="secondary"
                icon={<HugeIcon icon={WhatsappIcon} size={18} />}
              >
                Chat on WhatsApp
              </Button>
              <Link to="/faq" className="min-h-11 content-center font-medium text-ink">
                Common questions
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
