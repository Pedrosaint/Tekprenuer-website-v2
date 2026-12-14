import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { Logo } from '../../components/layout/logo'
import { Button } from '../../components/ui/button'
import { Heading } from '../../components/ui/heading'
import { Section } from '../../components/ui/section'
import { site } from '../../data/site-content'

/** Shown if a route throws (for example a lazy chunk fails to load on a flaky connection). */
export function RouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    // Always navy, like every page's first band, so the transparent header reads over it.
    <div data-theme="dark">
    {/* This screen replaces the whole app (no header above it), so it fills the viewport with no pull-under margin. */}
    <Section tone="band" eager className="flex min-h-dvh items-center" aria-labelledby="route-error-title">
      <div className="flex w-full flex-col items-start gap-6 lg:w-1/2">
        <Logo />
        <Heading id="route-error-title" level={1} size="h1" className="text-ink">
          {notFound ? 'Page not found' : 'Something went wrong'}
        </Heading>
        <p className="text-lead text-ink-muted">
          {notFound
            ? 'The page you are looking for does not exist.'
            : `The page could not be loaded. Check your connection and try again, or email ${site.contact.email}.`}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => window.location.reload()}>Reload the page</Button>
          <Button href="/" variant="secondary">
            Go to the home page
          </Button>
        </div>
      </div>
    </Section>
    </div>
  )
}
