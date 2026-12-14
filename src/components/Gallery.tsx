import type { Lang } from '../content'
import { photos, ui } from '../content'

type GalleryProps = { lang: Lang }

export const Gallery = ({ lang }: GalleryProps) => (
  <section className="gallery" id="gallery">
    <h2>{ui.galleryTitle[lang]}</h2>
    <div className="gallery__viewport">
      <div className="gallery__track">
        {photos.map(({ src, width, height, caption, credit }) => (
          <figure key={src}>
            <img src={src} alt={caption[lang]} width={width} height={height} />
            <figcaption>{caption[lang]} <small>{credit}</small></figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
)
