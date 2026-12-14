import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu01Icon, Rocket01Icon } from '@hugeicons/core-free-icons'
import { HugeIcon } from '../../components/ui/huge-icon'
import { NavLink, useLocation } from 'react-router-dom'
import { nav } from '../../data/site-content'
import { cn } from '../../lib/cn'
import { Button } from '../ui/button'
import { Container } from '../ui/container'
import { Logo } from './logo'
import { MobileDrawer } from './mobile-drawer'
import { ThemeToggle } from './theme-toggle'

/**
 * Sticky header with route highlighting. At the top of the page it is transparent,
 * so the first band (and the home hero's photo) runs behind it to the very top; once scrolled it becomes solid
 * (white in light mode, navy in dark mode). The prerender matches the first client render (transparent).
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => setOpen(false), [])
  const { pathname } = useLocation()
  // Every page's hero band is always dark (it forces data-theme="dark"), so while the transparent header floats
  // over one its own colours must be the dark ones, whatever the page theme is. The contact page is the one
  // exception: it opens on a light section, so the header keeps the page's own colours there.
  const overDarkHero = !scrolled && !pathname.startsWith('/contact')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      data-theme={overDarkHero ? 'dark' : undefined}
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled ? 'border-line bg-surface dark:bg-navy-950' : 'border-transparent bg-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3 sm:gap-6 lg:h-20">
        <Logo />

        <nav aria-label="Primary" className="hidden h-full xl:block">
          <ul className="flex h-full items-stretch gap-2">
            {nav.map((item) => (
              <li key={item.to} className="flex">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative inline-flex items-center px-4 text-base font-medium transition-colors',
                      isActive ? 'text-brand' : 'text-ink-muted hover:text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* Below xl the toggle lives in the mobile drawer instead, keeping the header bar uncluttered. */}
          <div className="hidden xl:block">
            <ThemeToggle />
          </div>
          <div className="hidden xl:block">
            <Button to="/contact#brief" size="sm">
              Start a project today
            </Button>
          </div>
          {/* Below xl: a compact button. Its full name is read out by assistive technology. */}
          <Button
            to="/contact#brief"
            size="sm"
            icon={<HugeIcon icon={Rocket01Icon} size={16} />}
            className="min-h-9! gap-1.5! px-2.5! text-[0.8125rem]! xl:hidden"
          >
            Start a project<span className="sr-only"> today</span>
          </Button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-haspopup="dialog"
            className="inline-flex size-11 items-center justify-center rounded-xl text-ink transition-colors hover:bg-ink/10 xl:hidden"
          >
            <HugeIcon icon={Menu01Icon} size={24} />
          </button>
        </div>
      </Container>

      <MobileDrawer open={open} onClose={close} returnFocusTo={menuButton} />
    </header>
  )
}
