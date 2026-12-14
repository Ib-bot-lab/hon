import { useRef, useState } from 'react'
import type { Photo } from '../content/media'
import { articles, photos, topics } from '../content/media'
import { say, ui } from '../content/site'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { ArticleCard } from '../components/ArticleCard'
import { Closing } from '../components/Closing'
import { PageHero } from '../components/PageHero'
import { Title } from '../components/Title'

const copy = {
  label: say('News', 'Labarai'),
  title: say('In the papers.', 'A jaridu.'),
  photosLabel: say('Gallery', 'Hotuna'),
  lead: say('What reporters have written, with links to the originals.', 'Abin da ’yan jarida suka rubuta, da hanyoyin zuwa asali.'),
  photos: say('In pictures', 'A hotuna'),
}

const ALL_PHOTOS: Photo[] = Object.values(photos)

export const News = () => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [topic, setTopic] = useState<(typeof topics)[number]['id']>('all')
  const [openPhoto, setOpenPhoto] = useState<Photo>()
  usePageMotion(ref)

  const visible = ALL_PHOTOS.filter((photo) => topic === 'all' || photo.topic === topic)

  const enlarge = (photo: Photo) => {
    setOpenPhoto(photo)
    dialogRef.current?.showModal()
  }

  return (
    <div ref={ref}>
      <PageHero title={copy.title} lead={copy.lead} label={copy.label} />
      <section className="section"><div className="cards">{articles.map((article) => <ArticleCard key={article.date} article={article} />)}</div></section>
      <section className="section section--tint">
        <Title text={copy.photos} label={copy.photosLabel} />
        <div className="album__topics" role="group" aria-label={t(copy.photos)}>
          {topics.map(({ id, label }) => <button key={id} type="button" aria-pressed={topic === id} onClick={() => setTopic(id)}>{t(label)}</button>)}
        </div>
        <div className="album__grid">
          {visible.map((photo) => (
            <button className="album__photo" key={photo.src} type="button" onClick={() => enlarge(photo)}>
              <img src={photo.src} alt={t(photo.caption)} width={photo.width} height={photo.height} loading="lazy" />
            </button>
          ))}
        </div>
      </section>
      <dialog className="lightbox" ref={dialogRef} onClick={() => dialogRef.current?.close()}>
        {openPhoto && (
          <figure>
            <img src={openPhoto.src} alt={t(openPhoto.caption)} width={openPhoto.width} height={openPhoto.height} />
            <figcaption>{t(openPhoto.caption)} <small>{openPhoto.credit}</small></figcaption>
          </figure>
        )}
        <button className="button" type="button">{t(ui.close)}</button>
      </dialog>
      <Closing />
    </div>
  )
}
