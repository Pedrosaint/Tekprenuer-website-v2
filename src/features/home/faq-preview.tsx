import { Link } from 'react-router-dom'
import { ArrowRight01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { faqs, site } from '../../data/site-content'
import { whatsappHref } from '../../lib/contact'
import { Accordion } from '../../components/ui/accordion'
import { Button } from '../../components/ui/button'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

const preview = faqs.filter((faq) => faq.preview).map(({ question, answer }) => ({ question, answer }))

/** FAQ preview: editorial header and a "Still not sure?" panel on the left, a flat ruled accordion on the right. */
export function FaqPreview() {
  return (
    <Section tone="light" aria-labelledby="faq-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <Reveal>
            <h2 id="faq-title" className="text-7xl leading-none sm:text-8xl">
              <span className="block font-display font-bold text-ink">Got</span>
              <span className="mt-2 block font-serif italic text-brand">questions?</span>
            </h2>
            <p className="mt-6 font-display text-xl font-semibold text-ink sm:text-2xl">
              The things businesses ask us before they start.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-10 rounded-2xl border border-line bg-raised p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">Still not sure?</h3>
              <p className="mt-2 text-ink-muted">Ask us directly, 9am to 5pm, Monday to Saturday (WAT).</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={whatsappHref(site.contact.whatsappWelcome)} icon={<HugeIcon icon={WhatsappIcon} size={18} />}>
                  WhatsApp us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Accordion items={preview} headingLevel={3} variant="rules" />
          <Link
            to="/faq"
            className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-medium text-brand"
          >
            See all questions
            <HugeIcon icon={ArrowRight01Icon} size={18} />
          </Link>
        </Reveal>
      </div>
    </Section>
  )
}
