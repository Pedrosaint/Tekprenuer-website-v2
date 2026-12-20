import { site } from '../../data/site-content'
import { Call02Icon, Mail01Icon, Rocket01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { HugeIcon } from '../../components/ui/huge-icon'
import { whatsappHref } from '../../lib/contact'
import { OrbitFallback } from '../three/orbit-fallback'
import { SceneHost } from '../three/scene-host'
import { Button } from '../ui/button'
import { Heading } from '../ui/heading'
import { Reveal } from '../ui/reveal'
import { Section } from '../ui/section'

interface CtaBandProps {
  title?: string
  lead?: string
}

/**
 * Final conversion band: headline and direct phone / email / WhatsApp buttons next to a live 3D orbit scene.
 * From `lg` the scene fills the right half behind the layout. Below that it gets its own zone above the copy
 * (the copy is pushed down by the matching top padding), so the globe and the brand belt never sit under text.
 */
export function CtaBand({
  title = "Let's build something that grows your business",
  lead = 'Tell us what you are working on. We will reply with clear next steps, not a sales script.',
}: CtaBandProps) {
  return (
    <Section
      tone="band"
      aria-labelledby="cta-title"
      backdrop={
        <SceneHost
          variant="orbit"
          fallback={
            <div className="absolute inset-0 flex justify-center">
              <div className="aspect-square h-full lg:aspect-auto lg:w-full"><OrbitFallback /></div>
            </div>
          }
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 mask-[linear-gradient(to_bottom,#000_70%,transparent)] sm:h-80 lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 lg:opacity-90 lg:mask-none"
        />
      }
    >
      <Reveal className="flex w-full flex-col gap-6 pt-48 sm:pt-52 lg:w-3/5 lg:pt-0">
        <Heading id="cta-title" level={2} size="h1" className="text-ink">
          {title}
        </Heading>
        <p className="text-lead text-ink-muted">{lead}</p>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact#brief" size="lg" icon={<HugeIcon icon={Rocket01Icon} size={20} />}>
            Start a project today
          </Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={`tel:${site.contact.phone}`} variant="secondary" icon={<HugeIcon icon={Call02Icon} size={18} />}>
            {site.contact.phoneDisplay}
          </Button>
          <Button href={`mailto:${site.contact.email}`} variant="secondary" icon={<HugeIcon icon={Mail01Icon} size={18} />}>
            Email us
          </Button>
          <Button
            href={whatsappHref(site.contact.whatsappWelcome)}
            variant="secondary"
            icon={<HugeIcon icon={WhatsappIcon} size={18} />}
          >
            WhatsApp
          </Button>
        </div>
        <p className="text-sm text-ink-muted">{site.support.policy}</p>
      </Reveal>
    </Section>
  )
}
