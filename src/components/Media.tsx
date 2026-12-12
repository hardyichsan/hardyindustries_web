import { ProjectArt } from './ProjectArt'
import type { ArtKind, Img } from '@/lib/types'

/** Uploaded photo, or the drawn placeholder while no photo exists yet. */
export function Photo({ image, art, variant = 0, label, priority = false }: { image?: Img; art: ArtKind; variant?: number; label: string; priority?: boolean }) {
  if (!image) return <ProjectArt kind={art} variant={variant} label={label} />
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image.url} alt={image.alt || label} width={image.width} height={image.height} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  )
}
