import { Suspense } from 'react'
import { Cancel01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeIcon } from '../../components/ui/huge-icon'
import { LinkedInGlyph } from '../../components/ui/brand-icons'
import { about, comparison, services, site, stats as siteStats } from '../../data/site-content'
import { Button } from '../../components/ui/button'
import { Heading } from '../../components/ui/heading'
import { Picture } from '../../components/ui/picture'
import { Reveal } from '../../components/ui/reveal'
import { Section } from '../../components/ui/section'

// The delivered count comes from the same shared figure as the home-page stats band, so the two can never disagree.
const delivered = siteStats.find((stat) => stat.label === 'Projects Delivered')
const stats: { value: string; label: string }[] = [
  { value: '2020', label: 'Founded' },
  { value: delivered ? `${delivered.value}${delivered.suffix}` : '27+', label: 'Projects delivered for businesses' },
  { value: String(services.length), label: 'Services under one roof' },
  { value: 'Lagos', label: 'Remote-first, working with clients anywhere' },
]

// All four members are client-confirmed. TODO(client): Chamberlain's LinkedIn URL.
// A slot with no `linkedin` shows a dashed placeholder icon until it is added. No bio line, per the client.
interface TeamSlot {
  name?: string
  role?: string
  photo?: string
  linkedin?: string
  exampleRole: string
}
const teamSlots: TeamSlot[] = [
  {
    name: 'Daniel Ezekiel',
    role: 'Chief Product Officer (CPO)',
    photo: 'team-daniel',
    linkedin: 'https://www.linkedin.com/in/danezekiel1',
    exampleRole: 'CPO',
  },
  {
    name: 'Nwaolisa Jude Chidera',
    role: 'Head of Engineering & Project Delivery Lead',
    photo: 'team-jude',
    linkedin: 'https://www.linkedin.com/in/nwaolisa-jude-010b78335/',
    exampleRole: 'Head of Engineering',
  },
  {
    name: 'Chukwuemeka Eze',
    role: 'Head of Mobile Engineering & Customer Success',
    photo: 'team-chukwuemeka',
    linkedin: 'https://www.linkedin.com/in/chukwuemeka-eze-564a55219',
    exampleRole: 'Head of Mobile Engineering',
  },
  {
    name: 'Chamberlain Ezigbo',
    role: 'Chief Technology Officer (CTO)',
    photo: 'team-chamberlain',
    exampleRole: 'CTO',
  },
]

const chip = 'inline-flex w-fit rounded-md border border-dashed border-brand/50 px-2.5 py-1 text-sm text-brand'

/** About page from the design: light editorial hero with stats, story with photo, team, principles and the problem/answer table. */
export function Component() {
  return (
    <>
      {/* The hero keeps its dark (navy) look in both themes, like every page header, and runs behind the transparent header. */}
      <div data-theme="dark">
      <Section
        tone="band"
        eager
        spacing="none"
        className="-mt-16 pt-28 pb-14 sm:pt-32 sm:pb-16 lg:-mt-20 lg:pt-36"
        aria-labelledby="about-title"
      >
        <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-brand uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />About us
        </p>
        <Heading id="about-title" level={1} size="display" className="mt-5 max-w-4xl text-ink">
          We help businesses <span className="font-serif font-normal text-brand italic">build, launch and grow.</span>
        </Heading>
        <p className="text-lead mt-6 max-w-xl text-ink-muted">
          {site.name} is a remote-first team based in Lagos, Nigeria. We partner with businesses and entrepreneurs to design
          and build digital products that drive real growth.
        </p>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="border-t border-ink/30 pt-5">
              <dd className="font-display text-3xl font-bold text-ink sm:text-4xl">{stat.value}</dd>
              <dt className="mt-1.5 text-sm text-ink-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Section>
      </div>

      <Suspense fallback={null}>
      <Section tone="light" aria-labelledby="story-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-5">
            <p className="text-sm font-semibold tracking-[0.18em] text-brand uppercase">Our story</p>
            <Heading id="story-title" level={2}>
              Technology, built around entrepreneurs.
            </Heading>
            <p className="text-lead text-ink-muted">
              {site.name} was founded by a team of four passionate technology professionals who shared a common vision: making
              technology more accessible and practical for entrepreneurs and businesses. We recognised that many businesses
              struggle to turn their ideas into functional digital solutions, scale their operations, and compete in an
              increasingly digital world. We started {site.name} to bridge that gap by combining creativity, technology, and
              strategic thinking to help businesses grow.
            </p>
            <p className="text-lead text-ink-muted">Our focus is simple: {about.teaserFocus}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-xl border border-line">
              <Picture
                name="about-story"
                skeleton
                alt="A crowd at a Lagos tech event beneath a banner reading Build. Ship. Scale."
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>
      </Suspense>

      <Suspense fallback={null}>
      <Section tone="alt" aria-labelledby="team-title">
        <div className="mb-10 grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <Heading id="team-title" level={2}>
            The people behind {site.name}
          </Heading>
          <p className="text-ink-muted lg:text-right">The team you will actually work with, from first call to launch.</p>
        </div>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {teamSlots.map((member, index) => (
            <li key={member.name ?? member.exampleRole}>
              <Reveal delay={(index % 4) * 0.07} className="flex h-full flex-col gap-3">
                {member.photo ? (
                  <div className="overflow-hidden rounded-xl border border-line">
                    <Picture
                      name={member.photo}
                      skeleton
                      alt={`${member.name}, ${member.role} at ${site.name}`}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                      className="aspect-4/5 w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-4/5 items-center justify-center rounded-xl border border-dashed border-brand/40 bg-brand/5">
                    <span className="text-sm text-brand">[Team photo {index + 1}]</span>
                  </div>
                )}
                <div className="flex flex-col items-start gap-1.5">
                  {member.name ? (
                    <span className="font-display text-lg font-semibold text-ink">{member.name}</span>
                  ) : (
                    <span className={`${chip} font-display font-semibold`}>[Full name]</span>
                  )}
                  {member.role ? (
                    <span className="text-sm font-medium text-brand">{member.role}</span>
                  ) : (
                    <span className="text-sm font-medium text-brand">[Role, e.g. {member.exampleRole}]</span>
                  )}
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="mt-1 inline-flex size-9 items-center justify-center rounded-lg border border-line text-[#0a66c2] transition-colors hover:border-ink/50"
                    >
                      <LinkedInGlyph />
                    </a>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex size-9 items-center justify-center rounded-lg border border-dashed border-brand/40 text-ink-muted"
                    >
                      <LinkedInGlyph />
                    </span>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      </Suspense>

      <Suspense fallback={null}>
      <Section tone="light" aria-labelledby="principles-title">
        <Heading id="principles-title" level={2}>
          Principles we work by
        </Heading>
        <ul className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {about.principles.map((principle, index) => (
            <li key={principle.title} className="border-t border-line pt-5">
              <Reveal delay={index * 0.07}>
                <p aria-hidden="true" className="font-serif text-xl italic text-brand">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{principle.title}</h3>
                <p className="mt-2 text-ink-muted">{principle.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-20 sm:mt-24" aria-labelledby="why-title" role="group">
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <Heading id="why-title" level={2}>
              {comparison.title}
            </Heading>
            <p className="text-ink-muted lg:text-right">{comparison.intro}</p>
          </div>
          <div className="mt-10">
            <div className="hidden gap-8 pb-3 md:grid md:grid-cols-2">
              <span className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">The usual problem</span>
              <span className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">How we do it</span>
            </div>
            {comparison.rows.map((row) => (
              <div key={row.pain} className="grid gap-3 border-t border-line py-5 last:border-b md:grid-cols-2 md:gap-8">
                <p className="flex items-start gap-3 text-ink-muted">
                  <HugeIcon icon={Cancel01Icon} size={18} className="mt-1 shrink-0 text-ink-muted/70" />
                  <span>
                    <span className="sr-only">The usual problem: </span>
                    {row.pain}
                  </span>
                </p>
                <p className="flex items-start gap-3 font-medium text-ink">
                  <HugeIcon icon={Tick02Icon} size={18} className="mt-1 shrink-0 text-brand" />
                  <span>
                    <span className="sr-only">How we do it: </span>
                    {row.answer}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Final nudge: always navy, like the panel on the services and work pages. */}
        <Reveal className="mt-16 sm:mt-20">
          <div data-theme="dark" className="tone-band rounded-2xl border border-line p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
              <div className="flex flex-col gap-3">
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Want to build with us?</h2>
                <p className="text-ink-muted">Tell us what you are working on. We will reply with honest next steps.</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                <Button to="/contact#brief">Start a project today</Button>
                <Button href={`tel:${site.contact.phone}`} variant="secondary">
                  Call {site.contact.phoneDisplay}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
      </Suspense>
    </>
  )
}
