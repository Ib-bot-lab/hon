import type { Photo } from '../content/media'
import type { Text } from '../content/site'
import { IS_DRAFT, ui } from '../content/site'
import { useT } from '../lang'
import { Motif } from './Motif'
import { Title } from './Title'

type PageHeroProps = { title: Text; lead: Text; label: Text; photo?: Photo; hasPortrait?: boolean }

export const PageHero = ({ title, lead, label, photo, hasPortrait = false }: PageHeroProps) => {
  const t = useT()
  return (
    <section className="page-hero" data-photo={Boolean(photo)} data-portrait={hasPortrait}>
      <div className="page-hero__motif"><Motif /></div>
      <div>
        <Title as="h1" text={title} label={label} />
        <p className="page-hero__lead" data-reveal>{t(lead)}</p>
      </div>
      {photo && <div className="page-hero__photo" data-reveal><img src={photo.src} alt={t(photo.caption)} width={photo.width} height={photo.height} /></div>}
      {hasPortrait && (
        <div className="page-hero__portrait" data-reveal>
          <img src="/img/hero-placeholder.png" alt="Placeholder for the candidate’s portrait" width="498" height="501" />
        </div>
      )}
      {hasPortrait && IS_DRAFT && <p className="page-hero__note">{t(ui.placeholder)}</p>}
    </section>
  )
}
