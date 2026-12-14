import { Call02Icon, Clock01Icon, Location01Icon, Mail01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import type { ReactNode } from 'react'
import { HugeIcon } from '../../components/ui/huge-icon'
import { site } from '../../data/site-content'
import { SocialLinks } from '../../components/shared/social-links'
import { Card } from '../../components/ui/card'
import { Heading } from '../../components/ui/heading'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'
import { realSocials } from '../../lib/content'
import { whatsappHref } from '../../lib/contact'
import { BriefForm } from './brief-form'

const steps = [
  { title: 'We read your brief', text: 'Someone on the team goes through it properly.' },
  { title: 'We reply within one working day', text: 'With questions, or a proposed next step.' },
  { title: 'Free discovery call', text: 'We talk through your goals, audience and constraints.' },
]

/** One way to reach us: icon tile, small uppercase label and the detail itself. */
function ContactRow({ icon, label, children }: { icon: typeof Call02Icon; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
        <HugeIcon icon={icon} size={22} />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 pt-0.5">
        <span className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">{label}</span>
        <span className="text-ink">{children}</span>
      </span>
    </li>
  )
}

const linkClass = 'break-all hover:text-brand'

/** Contact page from the design: editorial header, next steps and direct channels left; the brief form right. */
export function Component() {
  return (
    <Section tone="light" eager aria-labelledby="contact-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal className="flex flex-col gap-10">
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-brand uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />Contact
            </p>
            <Heading id="contact-title" level={1} size="display" className="mt-5 text-ink">
              Let&apos;s talk about
              <span className="mt-1 block font-serif font-normal text-brand italic">your project.</span>
            </Heading>
            <p className="text-lead mt-5 max-w-md text-ink-muted">
              Send us a brief or reach us directly. We read every message and reply with clear next steps.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.18em] text-ink uppercase">What happens next</h2>
            <ol className="mt-4 flex flex-col">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4 border-t border-line py-4 last:border-b">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line font-serif italic text-brand"
                  >
                    {index + 1}
                  </span>
                  <span className="flex flex-col gap-0.5 pt-1">
                    <h3 className="font-display font-semibold text-ink">{step.title}</h3>
                    <p className="text-sm text-ink-muted">{step.text}</p>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <ul className="flex flex-col gap-5" aria-label="Ways to reach us">
            <ContactRow icon={WhatsappIcon} label="WhatsApp">
              <a href={whatsappHref(site.contact.whatsappWelcome)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Chat on {site.contact.phoneDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={Call02Icon} label="Call">
              <a href={`tel:${site.contact.phone}`} className={linkClass}>
                {site.contact.phoneDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={Mail01Icon} label="Email">
              <a href={`mailto:${site.contact.email}`} className={linkClass}>
                {site.contact.email}
              </a>
            </ContactRow>
            <ContactRow icon={Clock01Icon} label="Hours">
              {site.support.hours}. Priority 24/7 for retained clients.
            </ContactRow>
            <ContactRow icon={Location01Icon} label="Location">
              {site.contact.office}
            </ContactRow>
          </ul>

          {realSocials.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">Follow us</p>
              <SocialLinks />
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <Card id="brief" padding="lg" className="flex scroll-mt-24 flex-col gap-6 bg-raised">
            <div className="flex flex-col gap-2">
              <Heading level={2} size="h2">
                Send us a project brief
              </Heading>
              <p className="text-ink-muted">The more you share, the more useful our first reply will be. Fields marked * are required.</p>
            </div>
            <BriefForm />
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
