import type { ReactNode } from 'react'
import type { IconKey } from '../../data/site-content'
import { Picture } from '../../components/ui/picture'
import { Button } from '../../components/ui/button'
import { Icon } from '../../components/ui/icon'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

/** The eight services in bento order (the numbers follow the visual order: the featured card reads 01). */
const cards: { slug: string; icon: IconKey; title: string; text: string }[] = [
  { slug: 'web-app-development', icon: 'code', title: 'Web & App Development', text: 'Turn your website and app into tools for attracting and converting customers.' },
  { slug: 'ai-powered-solutions', icon: 'brain', title: 'AI-Powered Solutions', text: 'Reduce repetitive business tasks through intelligent automation.' },
  { slug: 'ui-ux-design', icon: 'layout', title: 'UI/UX Design', text: 'Make your product easier to use and more effective.' },
  { slug: 'software-development', icon: 'cpu', title: 'Software Development', text: 'Replace manual processes with software built around your operations.' },
  { slug: 'branding-design', icon: 'palette', title: 'Branding & Design', text: 'Become the brand people recognise and choose.' },
  { slug: 'project-management', icon: 'clipboard', title: 'Project Management', text: 'Stay focused on your business; we keep your project on track.' },
  { slug: 'ecommerce-solutions', icon: 'cart', title: 'eCommerce Solutions', text: 'Turn visitors into buyers with effortless ordering and payment.' },
  { slug: 'marketing-digital', icon: 'megaphone', title: 'Marketing & Digital', text: 'Reach the right customers and turn attention into sales.' },
]

const number = (slug: string) => String(cards.findIndex((card) => card.slug === slug) + 1).padStart(2, '0')
const card = (slug: string) => cards.find((item) => item.slug === slug)!

/**
 * Browser + phone mockups for the featured card, showing real third-party product UIs
 * (TailAdmin's free demo dashboard; not Qalox, whose shots already appear in "Our work").
 * Same geometry as the original illustration: both devices run off the card's bottom/right
 * edges (the negative margins cancel the card's padding and the card's overflow-hidden clips them).
 */
function AppIllustration() {
  return (
    <div aria-hidden="true" className="relative mt-auto -mr-6 -mb-6 h-48 pt-8 sm:-mr-8 sm:-mb-8 sm:h-56">
      {/* Browser window with a real analytics dashboard, running off the right and bottom edges */}
      <div className="absolute top-8 right-0 bottom-0 left-[28%] overflow-hidden rounded-tl-xl bg-navy-950 sm:left-[36%]">
        <div className="flex items-center gap-1.5 px-4 py-2.5">
          <span className="size-2 rounded-full bg-royal-400" />
          <span className="size-2 rounded-full bg-royal-300" />
          <span className="size-2 rounded-full bg-white/70" />
          <span className="ml-3 h-3 max-w-40 flex-1 rounded-full bg-white/10" />
        </div>
        <div className="absolute inset-x-0 top-8 bottom-0 bg-white">
          <Picture name="ui-desktop" alt="" sizes="22rem" className="size-full object-cover object-top" />
        </div>
      </div>
      {/* Phone in front of the browser: a real-looking handset (dark body, island notch) with a real app screen */}
      <div className="absolute top-16 -bottom-8 left-[14%] z-10 w-24 rounded-2xl bg-navy-950 p-1 sm:top-20 sm:left-[27%] sm:w-28">
        <div className="relative size-full overflow-hidden rounded-xl bg-white">
          {/* The app screen starts below an empty status-bar strip, so the notch never covers it. */}
          <div className="absolute inset-x-0 top-5 bottom-0">
            <Picture name="ui-mobile" alt="" sizes="7rem" className="size-full object-cover object-top" />
          </div>
          <div className="absolute top-1.5 left-1/2 h-2 w-8 -translate-x-1/2 rounded-full bg-navy-950" />
        </div>
      </div>
    </div>
  )
}

/** Shared card shell. Not a link: the "All services" button below the grid is the only way into /services. */
function BentoCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-xl border border-line bg-raised p-6 ${className ?? ''}`}>
      {children}
    </div>
  )
}

function CardHeading({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <div className="mt-auto flex flex-col gap-1.5 pt-6">
      <h3 className="font-display text-xl font-semibold text-ink">{children}</h3>
      <p className="text-ink-muted">{card(slug).text}</p>
    </div>
  )
}

/** "What we do": an editorial header and a bento grid — one featured brand-blue card, a chat-bubble AI card, six compact cards. */
export function ServicesSection() {
  return (
    <Section tone="light" aria-labelledby="services-title">
      <div className="mb-12 grid gap-8 sm:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
        <Reveal>
          <h2 id="services-title" className="text-7xl leading-none sm:text-8xl">
            <span className="block font-display font-bold text-ink">What</span>
            <span className="mt-2 block font-serif italic text-brand">we do.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-3 lg:pb-2">
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Services built for businesses that want to grow.
          </p>
          <p className="text-lead text-ink-muted">
            From first idea to a product people love, everything you need under one roof.
          </p>
        </Reveal>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* 02 — featured, brand blue */}
        <li className="sm:col-span-2 lg:row-span-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-xl bg-royal-700 p-6 text-white sm:p-8">
              <span aria-hidden="true" className="font-serif text-2xl italic text-white/70">
                {number('web-app-development')}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">Web &amp; App Development</h3>
              <p className="mt-2 text-white/80">{card('web-app-development').text}</p>
              <AppIllustration />
            </div>
          </Reveal>
        </li>

        {/* 01 — AI, wide with chat bubbles */}
        <li className="sm:col-span-2">
          <Reveal delay={0.07} className="h-full">
            <BentoCard className="sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <div className="flex h-full flex-col">
                <span aria-hidden="true" className="font-serif text-2xl italic text-brand">
                  {number('ai-powered-solutions')}
                </span>
                <CardHeading slug="ai-powered-solutions">AI-Powered Solutions</CardHeading>
              </div>
              <div aria-hidden="true" className="mt-6 flex shrink-0 flex-col items-end gap-2 sm:mt-0 sm:pb-1">
                <span className="rounded-full bg-ink/10 px-4 py-2 text-sm text-ink">Do you deliver to Abuja?</span>
                <span className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-surface">Yes, in 2 days.</span>
              </div>
            </BentoCard>
          </Reveal>
        </li>

        {/* 03-08 — compact cards */}
        {cards
          .filter((item) => item.slug !== 'web-app-development' && item.slug !== 'ai-powered-solutions')
          .map((item, index) => (
            <li key={item.slug}>
              <Reveal delay={(index % 4) * 0.07} className="h-full">
                <BentoCard>
                  <div className="flex items-start justify-between">
                    <span className="text-brand">
                      <Icon name={item.icon} size={32} />
                    </span>
                    <span aria-hidden="true" className="font-serif text-xl italic text-ink-muted">
                      {number(item.slug)}
                    </span>
                  </div>
                  <CardHeading slug={item.slug}>{item.title}</CardHeading>
                </BentoCard>
              </Reveal>
            </li>
          ))}
      </ul>

      <div className="mt-12 flex justify-center">
        <Button to="/services" variant="secondary" arrow>
          All services
        </Button>
      </div>
    </Section>
  )
}
