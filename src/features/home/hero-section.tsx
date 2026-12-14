import { hero, trust } from '../../data/site-content'
// The 3D city is switched off for now (client request). To bring it back, restore this import, the two-column
// grid classes on the wrapper below, and the commented SceneHost block.
// import { SceneHost } from '../../components/three/scene-host'
import { HeroPhoto } from '../../components/shared/page-hero'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Heading } from '../../components/ui/heading'
import { Magnetic } from '../../components/ui/magnetic'
import { Section } from '../../components/ui/section'
import { PillarCards } from './pillars-section'

/**
 * The hero is part of the prerendered HTML and its heading is the page's LCP, so nothing in it starts hidden
 * or animates in: it must be visible from the first paint.
 */
export function HeroSection() {
  return (
    // The hero always keeps its dark (navy) look: the theme toggle changes the rest of the page, never this band.
    <div data-theme="dark">
    <Section
      tone="band"
      eager
      spacing="none"
      className="-mt-16 pt-26 pb-16 sm:pt-30 sm:pb-20 lg:-mt-20 lg:pt-36 lg:pb-24"
      aria-labelledby="hero-title"
      backdrop={<HeroPhoto name="hero-home" veil="bg-surface/70" />}
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <Badge tone="soft">{hero.eyebrow}</Badge>

          <Heading id="hero-title" level={1} size="display" className="text-ink">
            Promote Your Business With <span className="text-accent-ink">Tech</span>
          </Heading>

          <p className="text-lead text-ink-muted lg:w-4/5">{hero.subcopy}</p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Magnetic className="block sm:inline-block">
              <Button to="/services" size="lg" arrow fullWidth>
                {hero.primaryCta}
              </Button>
            </Magnetic>
            <Button to="/contact#brief" variant="secondary" size="lg">
              Start a project today
            </Button>
          </div>

          <p className="text-base font-medium text-ink">
            {trust.clientCount ? `Trusted by ${trust.clientCount}+ businesses` : trust.headline}
          </p>
        </div>

        {/* The spacer keeps the hero's layout and height exactly as with the 3D city on. The live city, commented
            out for now (restore it in place of the spacer, with "lg:has-data-[scene=off]:grid-cols-1
            motion-reduce:lg:grid-cols-1" back on the grid above):
        <SceneHost
          variant="city"
          className="relative w-full data-[scene=off]:hidden motion-reduce:hidden"
          fallback={<div aria-hidden="true" className="aspect-5/4" />}
        />
        */}
        <div aria-hidden="true" className="hidden aspect-5/4 w-full lg:block" />
      </div>

      <PillarCards />
    </Section>
    </div>
  )
}
