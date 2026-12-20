import { Button } from '../../components/ui/button'
import { Compass01Icon, Home01Icon, Mail01Icon } from '@hugeicons/core-free-icons'
import { HugeIcon } from '../../components/ui/huge-icon'
import { Heading } from '../../components/ui/heading'
import { Section } from '../../components/ui/section'
import { OrbitFallback } from '../../components/three/orbit-fallback'
import { SceneHost } from '../../components/three/scene-host'

/** Branded 404. Also rendered by detail pages when a slug does not exist. */
export function NotFoundContent() {
  return (
    // Always navy, like every page's first band, so the transparent header reads over it.
    <div data-theme="dark">
    <Section
      tone="band"
      eager
      className="-mt-16 flex min-h-[70vh] items-center pt-16 lg:-mt-20 lg:pt-20"
      aria-labelledby="not-found-title"
      backdrop={
        <SceneHost
          variant="orbit"
          fallback={
            <div className="absolute inset-0 flex justify-center">
              <div className="aspect-square h-full lg:aspect-auto lg:w-full"><OrbitFallback /></div>
            </div>
          }
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 mask-[linear-gradient(to_bottom,#000_70%,transparent)] lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 lg:opacity-70 lg:mask-none"
        />
      }
    >
      {/* Below lg the scene sits in its own zone above the copy (the top padding clears it); from lg it takes the right half, beside the copy. */}
      <div className="flex w-full flex-col items-start gap-6 pt-60 lg:w-1/2 lg:pt-0">
        <p className="font-display text-7xl font-semibold text-brand sm:text-8xl" aria-hidden="true">
          404
        </p>
        <Heading id="not-found-title" level={1} size="h1" className="text-ink">
          This page drifted out of orbit
        </Heading>
        <p className="text-lead text-ink-muted">
          The page you are looking for does not exist or has moved. Let us get you back on course.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button to="/" size="lg" icon={<HugeIcon icon={Home01Icon} size={20} />}>
            Back to home
          </Button>
          <Button to="/services" variant="secondary" size="lg" icon={<HugeIcon icon={Compass01Icon} size={20} />}>
            Explore services
          </Button>
          <Button to="/contact" variant="secondary" size="lg" icon={<HugeIcon icon={Mail01Icon} size={20} />}>
            Contact us
          </Button>
        </div>
      </div>
    </Section>
    </div>
  )
}

export const Component = NotFoundContent
