import type { Project } from '../../data/site-content'
import { cn } from '../../lib/cn'
import { Picture } from '../ui/picture'

/** Logo on a tile that always keeps enough contrast: white tile for dark logos, navy tile for white ones. */
export function LogoTile({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center overflow-hidden rounded-lg p-6',
        project.logoTone === 'light' ? 'bg-navy-950' : 'bg-white',
        className,
      )}
    >
      <Picture
        name={project.logo}
        alt={`${project.name} logo`}
        sizes="240px"
        className="h-auto max-h-16 w-auto object-contain"
      />
    </div>
  )
}
