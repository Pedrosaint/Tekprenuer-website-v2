import { NewTwitterIcon } from '@hugeicons/core-free-icons'
import { realSocials } from '../../lib/content'
import { cn } from '../../lib/cn'
import { LinkedInGlyph } from '../ui/brand-icons'
import { HugeIcon } from '../ui/huge-icon'

/** Social icons for the profiles in site-content.ts that have a real URL. Renders nothing when there are none. */
export function SocialLinks({ className }: { className?: string }) {
  if (realSocials.length === 0) return null
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {realSocials.map((social) => (
        <li key={social.id}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} (opens in a new tab)`}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-line text-ink transition-colors hover:border-ink/50"
          >
            {social.id === 'linkedin' ? <LinkedInGlyph size={20} /> : <HugeIcon icon={NewTwitterIcon} size={20} />}
          </a>
        </li>
      ))}
    </ul>
  )
}
